#!/usr/bin/env node
'use strict';

// Exercises the additive Worker routes against an isolated in-memory KV mock.
// No Cloudflare account, production KV, or real user records are touched.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'panel-silence-worker.js'), 'utf8');
const pageStart = source.indexOf('function wolfManagePageHTML(){');
const routerStart = source.indexOf('async function handleMyRoute(req, env, ctx, originalFetch){', pageStart);
const returnMarker = '  return null; // not our route';
const routerEndAt = source.indexOf(returnMarker, routerStart);
const routerClose = source.indexOf('\n}', routerEndAt);
if (pageStart < 0 || routerStart < 0 || routerEndAt < 0 || routerClose < 0) {
  throw new Error('Injected WOLF capability page/router was not found. Run repair-worker.js first.');
}
const fragment = source.slice(pageStart, routerClose + 2);

let adminAllowed = true;
const db = {
  users: { users: [{
    name: 'capability-test-user',
    uuid: 'preserve-uuid-001',
    subToken: 'preserve-sub-token-001',
    enabled: true,
    expiry: 0,
    quota: 0,
    used: 12345,
    maxConn: 10,
    note: 'before',
    createdAt: 1700000000000
  }]},
  state: { maint: {on:false,text:'',at:0}, announce:{on:false,text:'',at:0}, tickets:[{id:'T-TEST',user:'test-user',subject:'test ticket',status:'open',messages:[{from:'user',text:'help',at:1}]}] }
};
const isAdmin = async () => adminAllowed;
const jout = (value, status=200) => new Response(JSON.stringify(value), {status,headers:{'content-type':'application/json'}});
const readBody = async (req) => req.json();
const kvGet = async (_env,key,fallback) => key === 'panel_users' ? db.users : key === 'wolf_state' ? db.state : fallback;
const kvSet = async (_env,key,value) => { if(key==='panel_users')db.users=value; else if(key==='wolf_state')db.state=value; return true; };
const getWolfState = async () => db.state;
const saveWolfState = async (_env,value) => { db.state=value; };
const stubs = {
  isAdmin, jout, readBody, kvGet, kvSet, getWolfState, saveWolfState,
  computeStats: async () => ({total:1,active:1,expired:0,nearExpiry:0,disabled:0}),
  handleTgBot: async () => jout({ok:true}),
  handleAi: async () => jout({ok:true}),
  statusPageHTML: () => '',
  viewerPageHTML: () => '',
  randToken: () => 'test-token'
};
const names = Object.keys(stubs);
const factory = new Function(...names, fragment + '\nreturn handleMyRoute;');
const handle = factory(...names.map(name=>stubs[name]));
const env = {PUBLIC_URL:'https://wolf.example',KV:{get:async()=>null}};
const call = async (pathname,method='POST',body={}) => {
  const req = new Request('https://wolf.example'+pathname,{
    method,
    headers: method==='GET'?{}:{'content-type':'application/json'},
    body: method==='GET'?undefined:JSON.stringify(body)
  });
  return handle(req,env,{},async()=>new Response('{}'));
};
const json = async (response) => response.json();
let passed=0;
async function check(label,fn){await fn();process.stdout.write('PASS  '+label+'\n');passed++;}

(async()=>{
  await check('Admin management page requires a valid admin session',async()=>{
    adminAllowed=false;
    const r=await call('/_my/manage','GET');
    assert.equal(r.status,401);
    adminAllowed=true;
  });
  await check('Admin management page renders WOLF user controls',async()=>{
    const r=await call('/_my/manage','GET');
    const html=await r.text();
    assert.equal(r.status,200);
    assert.match(html,/MASTER YOUSEF WOLF/);
    assert.match(html,/downloadBackup/);
    assert.match(html,/cfgLocations/);
    assert.match(html,/copyConfigs/);
    const scriptStart=html.indexOf('<script>')+8; const scriptEnd=html.indexOf('</script>',scriptStart); const script=scriptStart>=8&&scriptEnd>=scriptStart?html.slice(scriptStart,scriptEnd):null;
    assert.ok(script,'management page script exists');
    new Function(script);
  });
  await check('Health endpoint reports KV read capability',async()=>{
    const j=await json(await call('/_my/api/health','GET'));
    assert.equal(j.ok,true);assert.equal(j.kvBound,true);assert.equal(j.kvReadable,true);
  });
  await check('Usage summary totals actual persisted usage',async()=>{
    const j=await json(await call('/_my/api/usage'));
    assert.equal(j.usedBytes,12345);assert.equal(j.usersWithUsage,1);assert.equal(j.source,'panel_users.used');
  });
  await check('User detail returns subscription link without changing identifiers',async()=>{
    const j=await json(await call('/_my/api/user/detail','POST',{name:'capability-test-user'}));
    assert.equal(j.user.subUrl,'https://wolf.example/sub?token=preserve-sub-token-001');
    assert.equal(db.users.users[0].uuid,'preserve-uuid-001');
  });
  await check('User update persists settings while preserving UUID and subscription token',async()=>{
    const before=Date.now();
    const j=await json(await call('/_my/api/user/update','POST',{name:'capability-test-user',enabled:false,extendDays:2,quotaGb:5,maxConn:3,note:'updated'}));
    const u=db.users.users[0];
    assert.equal(j.ok,true);assert.equal(u.enabled,false);assert.equal(u.quota,5*1073741824);
    assert.equal(u.maxConn,3);assert.equal(u.note,'updated');
    assert.ok(u.expiry>=before+2*86400000);assert.equal(u.uuid,'preserve-uuid-001');
    assert.equal(u.subToken,'preserve-sub-token-001');assert.equal(u.used,12345);
  });
  await check('Invalid connection limits are rejected without writes',async()=>{
    const old=db.users.users[0].maxConn;
    const r=await call('/_my/api/user/update','POST',{name:'capability-test-user',maxConn:0});
    assert.equal(r.status,400);assert.equal(db.users.users[0].maxConn,old);
  });
  await check('Usage reset is admin-only and read-back verified',async()=>{
    const j=await json(await call('/_my/api/user/reset-usage','POST',{name:'capability-test-user'}));
    assert.equal(j.ok,true);assert.equal(db.users.users[0].used,0);
  });
  await check('Ticket list and admin reply/close preserve the existing ticket flow',async()=>{
    const listed=await json(await call('/_my/api/tickets'));
    assert.equal(listed.tickets.length,1);assert.equal(listed.tickets[0].id,'T-TEST');
    const reply=await json(await call('/_my/api/ticket/reply','POST',{id:'T-TEST',text:'resolved',close:true}));
    assert.equal(reply.ok,true);assert.equal(db.state.tickets[0].status,'closed');
    assert.equal(db.state.tickets[0].messages.at(-1).text,'resolved');
  });
  await check('Backup export is authenticated and read-only',async()=>{
    const r=await call('/_my/api/backup/export','GET');
    assert.equal(r.status,200);assert.match(r.headers.get('content-disposition'),/attachment/);
    const j=await r.json();assert.equal(j.format,'wolf-backup-v1');
    assert.equal(j.users.users[0].uuid,'preserve-uuid-001');
  });
  await check('Unauthorized user updates are rejected',async()=>{
    adminAllowed=false;
    const before=JSON.stringify(db.users);
    const r=await call('/_my/api/user/update','POST',{name:'capability-test-user',enabled:true});
    assert.equal(r.status,401);assert.equal(JSON.stringify(db.users),before);
    adminAllowed=true;
  });
  await check('Bulk status changes are verified and preserve identifiers',async()=>{
    db.users.users.push({name:'second-capability-user',uuid:'preserve-uuid-002',subToken:'preserve-sub-token-002',enabled:false,expiry:0,quota:0,used:0,maxConn:10});
    const j=await json(await call('/_my/api/users/bulk-status','POST',{action:'enable',names:['capability-test-user','second-capability-user','missing-user']}));
    assert.equal(j.ok,true);assert.equal(j.verified,2);assert.equal(j.missing,1);
    assert.equal(db.users.users[0].uuid,'preserve-uuid-001');
    assert.equal(db.users.users[1].subToken,'preserve-sub-token-002');
    assert.equal(db.users.users[1].enabled,true);
  });
  await check('Bulk status refuses changes while emergency kill switch is active',async()=>{
    db.state.kill={on:true,savedEnabled:{},at:Date.now()};
    const before=JSON.stringify(db.users);
    const r=await call('/_my/api/users/bulk-status','POST',{action:'disable',names:['capability-test-user']});
    assert.equal(r.status,409);assert.equal(JSON.stringify(db.users),before);
    db.state.kill={on:false,savedEnabled:{},at:0};
  });
  await check('Backup export rejects unauthenticated requests',async()=>{
    adminAllowed=false;
    const r=await call('/_my/api/backup/export','GET');
    assert.equal(r.status,401);
    adminAllowed=true;
  });
  await check('Usage endpoint rejects unauthenticated requests',async()=>{
    adminAllowed=false;
    const r=await call('/_my/api/usage');
    assert.equal(r.status,401);
    adminAllowed=true;
  });
  await check('Bulk status rejects invalid actions without changing users',async()=>{
    const before=JSON.stringify(db.users);
    const r=await call('/_my/api/users/bulk-status','POST',{action:'erase',names:['capability-test-user']});
    assert.equal(r.status,400);assert.equal(JSON.stringify(db.users),before);
  });

  await check('Protocol preview creates VLESS, Trojan and Shadowsocks links without persisting users',async()=>{
    const before=JSON.stringify(db.users);
    const j=await json(await call('/_my/api/config/preview','POST',{
      name:'WOLF Test',host:'node.example.com',port:443,
      uuid:'123e4567-e89b-42d3-a456-426614174000',password:'strong-test-password',
      sni:'node.example.com',wsHost:'node.example.com',wsPath:'/ws',method:'chacha20-ietf-poly1305',tls:true
    }));
    assert.equal(j.ok,true,JSON.stringify(j));
    assert.match(j.configs.vless,/^vless:\/\//);
    assert.match(j.configs.trojan,/^trojan:\/\//);
    assert.match(j.configs.shadowsocks,/^ss:\/\//);
    const ssUserInfo=j.configs.shadowsocks.slice(5).split('@')[0];
    assert.doesNotMatch(ssUserInfo,/[+/=]/);
    assert.equal(Buffer.from(ssUserInfo.replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8'),'chacha20-ietf-poly1305:strong-test-password');
    assert.match(j.configs.vless,/security=tls/);
    assert.ok(j.configs.subscriptionBase64.length>20);
    assert.match(j.configs.clashYaml,/type: vless/);
    assert.match(j.configs.clashYaml,/type: trojan/);
    assert.match(j.configs.clashYaml,/type: ss/);
    assert.equal(Buffer.from(j.configs.subscriptionBase64,'base64').toString('utf8'),[j.configs.vless,j.configs.trojan,j.configs.shadowsocks].join('\n'));
    assert.equal(JSON.stringify(db.users),before);
  });

  await check('Multi-location preview bundles up to eight validated endpoints',async()=>{
    const j=await json(await call('/_my/api/config/preview','POST',{
      name:'WOLF Multi',host:'base.example.com',port:443,
      uuid:'123e4567-e89b-42d3-a456-426614174000',password:'strong-test-password',
      locations:[{host:'eu.example.com',port:443},{host:'us.example.com',port:8443}]
    }));
    assert.equal(j.ok,true,JSON.stringify(j));
    assert.equal(j.configs.locations,2);
    assert.match(j.configs.vless,/eu\.example\.com/);
    assert.match(j.configs.vless,/us\.example\.com/);
    assert.equal((j.configs.clashYaml.match(/type: vless/g)||[]).length,2);
    const decoded=Buffer.from(j.configs.subscriptionBase64,'base64').toString('utf8');
    assert.equal(decoded.split('\n').length,6);
  });
  await check('Multi-location preview refuses more than eight endpoints',async()=>{
    const base={name:'WOLF',host:'node.example.com',port:443,uuid:'123e4567-e89b-42d3-a456-426614174000',password:'strong-test-password'};
    const r=await call('/_my/api/config/preview','POST',{...base,locations:Array.from({length:9},(_,i)=>({host:'n'+i+'.example.com',port:443}))});
    assert.equal(r.status,400);
  });
  await check('Protocol preview rejects unauthenticated requests',async()=>{
    adminAllowed=false;
    const r=await call('/_my/api/config/preview','POST',{});
    assert.equal(r.status,401);
    adminAllowed=true;
  });
  await check('Protocol preview rejects invalid ports and hostnames',async()=>{
    const base={name:'WOLF',host:'node.example.com',port:443,uuid:'123e4567-e89b-42d3-a456-426614174000',password:'strong-test-password'};
    const badPort=await call('/_my/api/config/preview','POST',{...base,port:70000});
    assert.equal(badPort.status,400);
    const badHost=await call('/_my/api/config/preview','POST',{...base,host:'https://evil.example/path'});
    assert.equal(badHost.status,400);
  });
  process.stdout.write('WOLF capability route tests passed: '+passed+'\n');
})().catch(error=>{console.error(error);process.exit(1);});
