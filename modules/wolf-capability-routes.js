

  // Independent protocol URI preview. It does not provision servers or alter user records.
  function wolfBuildProtocolPreview(input){
    if(Array.isArray(input.locations)){
      if(input.locations.length<1||input.locations.length>8) throw new Error('تعداد موقعیت‌ها باید بین ۱ تا ۸ باشد.');
      const shared=Object.assign({},input);
      delete shared.locations;
      const items=input.locations.map((location,index)=>wolfBuildProtocolPreview(Object.assign({},shared,location,{name:location.name||((shared.name||'WOLF')+' '+(index+1))})));
      const links=[];
      items.forEach(item=>links.push(item.vless,item.trojan,item.shadowsocks));
      const bytes=new TextEncoder().encode(links.join('\n'));
      let binary='';
      for(let i=0;i<bytes.length;i++) binary+=String.fromCharCode(bytes[i]);
      const combinedYaml='proxies:\n'+items.map(item=>item.clashYaml.slice(item.clashYaml.indexOf('\n')+1)).join('\n');
      return {locations:items.length,vless:items.map(x=>x.vless).join('\n'),trojan:items.map(x=>x.trojan).join('\n'),shadowsocks:items.map(x=>x.shadowsocks).join('\n'),subscriptionBase64:btoa(binary),clashYaml:combinedYaml,notice:'این خروجی فقط لینک چندموقعیتی می‌سازد؛ هیچ نودی provision یا health-check و failover واقعی انجام نمی‌دهد.'};
    }
    const name=String(input.name||'WOLF').trim().slice(0,80);
    const host=String(input.host||'').trim().toLowerCase();
    const port=Number(input.port);
    const uuid=String(input.uuid||'').trim();
    const password=String(input.password||'');
    const sni=String(input.sni||host).trim().toLowerCase();
    const wsHost=String(input.wsHost||sni||host).trim().toLowerCase();
    let wsPath=String(input.wsPath||'/').trim();
    const tls=input.tls!==false;
    const method=String(input.method||'chacha20-ietf-poly1305');
    if(!/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/.test(host)) throw new Error('دامنه یا IP مقصد نامعتبر است.');
    if(!Number.isInteger(port)||port<1||port>65535) throw new Error('پورت باید بین ۱ تا ۶۵۵۳۵ باشد.');
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(uuid)) throw new Error('UUID معتبر وارد کن.');
    if(password.length<8||password.length>256) throw new Error('رمز پروتکل باید بین ۸ تا ۲۵۶ نویسه باشد.');
    if(!/^[a-z0-9.-]{1,253}$/.test(sni)||! /^[a-z0-9.-]{1,253}$/.test(wsHost)) throw new Error('SNI یا Host نامعتبر است.');
    if(!wsPath.startsWith('/')) wsPath='/'+wsPath;
    if(wsPath.length>256||/[\r\n?#]/.test(wsPath)) throw new Error('مسیر WebSocket نامعتبر است.');
    const allowed=['chacha20-ietf-poly1305','aes-128-gcm','aes-256-gcm'];
    if(!allowed.includes(method)) throw new Error('روش رمزنگاری Shadowsocks پشتیبانی نمی‌شود.');
    const enc=encodeURIComponent;
    const label=enc(name);
    const common='&type=ws&host='+enc(wsHost)+'&path='+enc(wsPath);
    const vless='vless://'+uuid+'@'+host+':'+port+'?encryption=none&security='+(tls?'tls':'none')+'&sni='+enc(sni)+common+'#'+label;
    const trojan='trojan://'+enc(password)+'@'+host+':'+port+'?security='+(tls?'tls':'none')+'&sni='+enc(sni)+common+'#'+label;
    const raw=method+':'+password;
    const bytes=new TextEncoder().encode(raw);
    let binary='';
    for(let i=0;i<bytes.length;i++) binary+=String.fromCharCode(bytes[i]);
    const userinfo=btoa(binary).split('+').join('-').split('/').join('_').replace(/=+$/,'');
    const plugin='v2ray-plugin;mode=websocket'+(tls?';tls':'')+';host='+wsHost+';path='+wsPath;
    const ss='ss://'+userinfo+'@'+host+':'+port+'/?plugin='+enc(plugin)+'#'+label;
    const all=[vless,trojan,ss];
    const subBytes=new TextEncoder().encode(all.join('\n'));
    let subBinary='';
    for(let i=0;i<subBytes.length;i++) subBinary+=String.fromCharCode(subBytes[i]);
    const subscriptionBase64=btoa(subBinary);
    const q=(value)=>JSON.stringify(String(value));
    const clashYaml=[
      'proxies:',
      '  - name: '+q(name+' VLESS'),
      '    type: vless',
      '    server: '+q(host),
      '    port: '+port,
      '    uuid: '+q(uuid),
      '    network: ws',
      '    tls: '+(tls?'true':'false'),
      '    servername: '+q(sni),
      '    ws-opts:',
      '      path: '+q(wsPath),
      '      headers:',
      '        Host: '+q(wsHost),
      '  - name: '+q(name+' Trojan'),
      '    type: trojan',
      '    server: '+q(host),
      '    port: '+port,
      '    password: '+q(password),
      '    network: ws',
      '    tls: '+(tls?'true':'false'),
      '    sni: '+q(sni),
      '    ws-opts:',
      '      path: '+q(wsPath),
      '      headers:',
      '        Host: '+q(wsHost),
      '  - name: '+q(name+' Shadowsocks'),
      '    type: ss',
      '    server: '+q(host),
      '    port: '+port,
      '    cipher: '+q(method),
      '    password: '+q(password),
      '    plugin: v2ray-plugin',
      '    plugin-opts:',
      '      mode: websocket',
      '      tls: '+(tls?'true':'false'),
      '      host: '+q(wsHost),
      '      path: '+q(wsPath)
    ].join('\n');
    return {vless,trojan,shadowsocks:ss,subscriptionBase64,clashYaml,notice:'این خروجی فقط لینک و فایل متنی بر اساس ورودی است؛ ساخت سرور، تست نود و تضمین اتصال انجام نمی‌دهد.'};
  }

  // WOLF CAPABILITY ROUTES V1 — additive only; never removes or replaces user records.
  if (path === '/_my/manage' && method === 'GET'){
    if (!await isAdmin(req, env, ctx, originalFetch)) return new Response('Unauthorized', {status:401, headers:{'cache-control':'no-store'}});
    return new Response(wolfManagePageHTML(), {headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
  }

  if (path === '/_my/api/config/preview' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const body = await readBody(req);
    try { return jout({ok:true,configs:wolfBuildProtocolPreview(body)}); }
    catch(e){ return jout({error:e.message||'ورودی نامعتبر است'}, 400); }
  }
  if (path === '/_my/api/usage' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const users = await kvGet(env, 'panel_users', {users:[]});
    let usedBytes = 0, quotaBytes = 0, usersWithUsage = 0, usersWithQuota = 0;
    for (const u of (users.users||[])){
      const used = Math.max(0, Number(u.used)||0);
      const quota = Math.max(0, Number(u.quota)||0);
      usedBytes += used;
      quotaBytes += quota;
      if (used > 0) usersWithUsage++;
      if (quota > 0) usersWithQuota++;
    }
    return jout({ok:true,source:'panel_users.used',usedBytes:usedBytes,quotaBytes:quotaBytes,usersWithUsage:usersWithUsage,usersWithQuota:usersWithQuota,at:Date.now()});
  }
  if (path === '/_my/api/backup/export' && method === 'GET'){
    if (!admin) return new Response('Unauthorized', {status:401,headers:{'cache-control':'no-store'}});
    const users = await kvGet(env, 'panel_users', {users:[]});
    const st = await getWolfState(env);
    const payload = JSON.stringify({format:'wolf-backup-v1',generatedAt:Date.now(),users:users,wolf_state:st}, null, 2);
    const filename = 'wolf-backup-' + new Date().toISOString().replace(/[:.]/g,'-') + '.json';
    return new Response(payload,{headers:{'content-type':'application/json; charset=utf-8','content-disposition':'attachment; filename="'+filename+'"','cache-control':'no-store, private'}});
  }
  if (path === '/_my/api/health' && method === 'GET'){
    let kvReadable = false;
    try { if (env && env.KV) { await env.KV.get('wolf_state'); await env.KV.get('panel_users'); kvReadable = true; } } catch(e) {}
    return jout({ok:true, worker:'responding', kvBound:!!(env && env.KV), kvReadable:kvReadable, at:Date.now()});
  }
  if (path === '/_my/api/user/detail' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const body = await readBody(req);
    const name = (body.name||'').toString().trim();
    if (!name || name.length > 120) return jout({error:'نام کاربر نامعتبر است'}, 400);
    const users = await kvGet(env, 'panel_users', {users:[]});
    const u = (users.users||[]).find(x=>x.name===name);
    if (!u) return jout({error:'کاربر پیدا نشد'}, 404);
    const host = (env.PUBLIC_URL || url.origin).toString().trim().replace(/^https?:\/\//i,'').replace(/\/+$/,'');
    const subUrl = u.subToken ? 'https://' + host + '/sub?token=' + encodeURIComponent(u.subToken) : '';
    return jout({user:{name:u.name,enabled:!!u.enabled,expiry:Number(u.expiry)||0,quota:Number(u.quota)||0,used:Number(u.used)||0,maxConn:Number(u.maxConn)||10,note:(u.note||'').toString().slice(0,500),subUrl:subUrl}});
  }
  if (path === '/_my/api/user/update' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const body = await readBody(req);
    const name = (body.name||'').toString().trim();
    if (!name || name.length > 120) return jout({error:'نام کاربر نامعتبر است'}, 400);
    const users = await kvGet(env, 'panel_users', {users:[]});
    const u = (users.users||[]).find(x=>x.name===name);
    if (!u) return jout({error:'کاربر پیدا نشد'}, 404);
    if (typeof body.enabled === 'boolean'){
      const state = await getWolfState(env);
      if (body.enabled && state.kill && state.kill.on) return jout({error:'کلید قطع اضطراری فعال است؛ ابتدا آن را غیرفعال کنید'}, 409);
      u.enabled = body.enabled;
    }
    if (body.extendDays !== undefined){
      const days = Number(body.extendDays);
      if (!Number.isInteger(days) || days < 0 || days > 36500) return jout({error:'تعداد روز تمدید نامعتبر است'}, 400);
      if (days > 0) u.expiry = Math.max(Number(u.expiry)||0, Date.now()) + days*86400000;
    }
    if (body.quotaGb !== undefined){
      const gb = Number(body.quotaGb);
      if (!Number.isFinite(gb) || gb < 0 || gb > 100000) return jout({error:'حجم نامعتبر است'}, 400);
      u.quota = gb === 0 ? 0 : Math.round(gb*1073741824);
    }
    if (body.maxConn !== undefined){
      const n = Number(body.maxConn);
      if (!Number.isInteger(n) || n < 1 || n > 64) return jout({error:'حداکثر اتصال باید بین ۱ تا ۶۴ باشد'}, 400);
      u.maxConn = n;
    }
    if (body.note !== undefined) u.note = String(body.note).slice(0,500);
    if (!await kvSet(env, 'panel_users', users)) return jout({error:'ذخیره در KV ناموفق بود'}, 503);
    const check = await kvGet(env, 'panel_users', {users:[]});
    const saved = (check.users||[]).find(x=>x.name===name);
    if (!saved) return jout({error:'ذخیره انجام شد اما بازخوانی تأیید نشد'}, 503);
    return jout({ok:true,user:{name:saved.name,enabled:!!saved.enabled,expiry:Number(saved.expiry)||0,quota:Number(saved.quota)||0,used:Number(saved.used)||0,maxConn:Number(saved.maxConn)||10,note:(saved.note||'').toString().slice(0,500)}});
  }
  if (path === '/_my/api/users/bulk-status' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const body = await readBody(req);
    const action = body.action;
    if (action !== 'enable' && action !== 'disable') return jout({error:'عملیات نامعتبر است'}, 400);
    const names = Array.isArray(body.names) ? [...new Set(body.names.map(x=>String(x).trim()).filter(x=>x && x.length<=120))] : [];
    if (!names.length || names.length > 50) return jout({error:'بین ۱ تا ۵۰ کاربر انتخاب کنید'}, 400);
    const state = await getWolfState(env);
    if (state.kill && state.kill.on) return jout({error:'کلید قطع اضطراری فعال است؛ ابتدا آن را غیرفعال کنید'}, 409);
    const users = await kvGet(env, 'panel_users', {users:[]});
    const selected = new Set(names);
    let changedCount = 0, missingCount = 0;
    for (const u of (users.users||[])){
      if (selected.has(u.name)){ if (!!u.enabled !== (action === 'enable')) changedCount++; u.enabled = action === 'enable'; selected.delete(u.name); }
    }
    missingCount = selected.size;
    if (!await kvSet(env, 'panel_users', users)) return jout({error:'ذخیره در KV ناموفق بود'}, 503);
    const check = await kvGet(env, 'panel_users', {users:[]});
    const expected = action === 'enable';
    const verified = (check.users||[]).filter(u=>names.includes(u.name) && !!u.enabled === expected).length;
    if (verified !== names.length - missingCount) return jout({error:'بازخوانی تغییر گروهی کامل تأیید نشد'}, 503);
    return jout({ok:true,action:action,updated:changedCount,missing:missingCount,verified:verified});
  }
  if (path === '/_my/api/user/reset-usage' && method === 'POST'){
    if (!admin) return jout({error:'unauthorized'}, 401);
    const body = await readBody(req);
    const name = (body.name||'').toString().trim();
    if (!name || name.length > 120) return jout({error:'نام کاربر نامعتبر است'}, 400);
    const users = await kvGet(env, 'panel_users', {users:[]});
    const u = (users.users||[]).find(x=>x.name===name);
    if (!u) return jout({error:'کاربر پیدا نشد'}, 404);
    u.used = 0;
    if (!await kvSet(env, 'panel_users', users)) return jout({error:'ذخیره در KV ناموفق بود'}, 503);
    const check = await kvGet(env, 'panel_users', {users:[]});
    const saved = (check.users||[]).find(x=>x.name===name);
    if (!saved || Number(saved.used)!==0) return jout({error:'بازخوانی صفرشدن مصرف تأیید نشد'}, 503);
    return jout({ok:true,name:name,used:0});
  }
