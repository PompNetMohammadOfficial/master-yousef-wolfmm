
function wolfManagePageHTML(){
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>مدیریت کاربران | MASTER YOUSEF WOLF</title>
<style>
:root{color-scheme:dark;--bg:#08090f;--card:#111522;--line:#283149;--gold:#e7bd63;--text:#eef2ff;--muted:#aab3c8;--blue:#6daeff}
*{box-sizing:border-box}body{margin:0;padding:18px;background:radial-gradient(circle at 15% 0%,#1a1730,transparent 42%),var(--bg);color:var(--text);font:14px system-ui,Tahoma,sans-serif}
main{max-width:900px;margin:auto}.head,.card{background:rgba(17,21,34,.94);border:1px solid var(--line);border-radius:18px;padding:18px;margin-bottom:14px;box-shadow:0 12px 35px #0005}
h1{font-size:20px;margin:0 0 6px;color:var(--gold)}h2{font-size:16px;margin:0 0 14px}.muted{color:var(--muted);font-size:12px}
.row{display:flex;gap:8px;flex-wrap:wrap}.row>*{flex:1;min-width:120px}
input,select,textarea,button{font:inherit;border-radius:10px;padding:11px;border:1px solid var(--line);background:#0b1020;color:var(--text);width:100%}
button{background:linear-gradient(135deg,#263b60,#17243c);border-color:#49658d;cursor:pointer;font-weight:700}
button.primary{background:linear-gradient(135deg,#76551c,#443317);border-color:var(--gold);color:#fff3d4}
button.danger{border-color:#8e4149;color:#ffd9dc}
#users{display:grid;gap:8px;margin-top:12px}.user{border:1px solid var(--line);border-radius:12px;padding:12px;background:#0b1020;text-align:right}.user-open{width:calc(100% - 34px);border:0;padding:4px;background:transparent;text-align:right;cursor:pointer}.user b{color:var(--gold)}.user small{display:block;color:var(--muted);margin-top:5px}
#editor{display:none}.field{margin:10px 0}.field label{display:block;color:var(--muted);font-size:12px;margin:0 0 6px}.status{padding:9px;border-radius:10px;background:#0b1020;color:var(--muted);margin:8px 0;word-break:break-word}
#message{min-height:22px;color:var(--gold);margin-top:8px}.link{color:var(--blue);word-break:break-all}
@media(max-width:600px){body{padding:10px}.head,.card{padding:14px}.row>*{min-width:100%}}
</style></head>
<body><main>
<section class="head"><h1>🐺 MASTER YOUSEF WOLF</h1><div>مدیریت امن کاربران و اشتراک‌ها</div><p class="muted">این صفحه فقط داده‌های موجود را ویرایش می‌کند؛ حذف کاربر، UUID یا توکن اشتراک انجام نمی‌دهد.</p></section>
<section class="card"><h2>سازندهٔ لینک پروتکل‌ها</h2>
<p class="muted">ساخت پیش‌نمایش لینک VLESS، Trojan و Shadowsocks از اطلاعاتی که وارد می‌کنی. این ابزار سرور یا نود ایجاد نمی‌کند و اتصال را تست نمی‌کند.</p>
<div class="row"><div class="field"><label for="cfgName">نام کانفیگ</label><input id="cfgName" value="MASTER YOUSEF WOLF"></div><div class="field"><label for="cfgHost">دامنه یا IP سرور</label><input id="cfgHost" placeholder="node.example.com"></div><div class="field"><label for="cfgPort">پورت</label><input id="cfgPort" type="number" min="1" max="65535" value="443"></div></div>
<div class="field"><label for="cfgLocations">موقعیت‌های اضافی (هر خط دامنه:پورت؛ حداکثر ۸)</label><textarea id="cfgLocations" rows="3" placeholder="node-eu.example.com:443&#10;node-us.example.com:443"></textarea></div>
<div class="row"><div class="field"><label for="cfgUuid">UUID برای VLESS</label><input id="cfgUuid" placeholder="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"></div><div class="field"><label for="cfgPassword">رمز Trojan و Shadowsocks</label><input id="cfgPassword" type="password" minlength="8" maxlength="256"></div></div>
<div class="row"><div class="field"><label for="cfgSni">SNI</label><input id="cfgSni" placeholder="node.example.com"></div><div class="field"><label for="cfgWsHost">WebSocket Host</label><input id="cfgWsHost" placeholder="node.example.com"></div><div class="field"><label for="cfgWsPath">WebSocket Path</label><input id="cfgWsPath" value="/"></div></div>
<div class="row"><div class="field"><label for="cfgMethod">رمزنگاری Shadowsocks</label><select id="cfgMethod"><option>chacha20-ietf-poly1305</option><option>aes-128-gcm</option><option>aes-256-gcm</option></select></div><div class="field"><label for="cfgTls">امنیت انتقال</label><select id="cfgTls"><option value="true">TLS</option><option value="false">بدون TLS</option></select></div></div>
<button class="primary" id="buildConfigs">ساخت پیش‌نمایش لینک‌ها</button><pre class="status" id="configOutput" style="white-space:pre-wrap;overflow-wrap:anywhere">هنوز لینکی ساخته نشده است.</pre><button id="copyConfigs">کپی همهٔ خروجی‌ها</button>
</section>
<section class="card"><h2>سلامت KV و مصرف ثبت‌شده</h2><div class="status" id="health">در حال بررسی KV...</div><div class="status" id="usage">در حال خواندن مصرف ثبت‌شده...</div><div class="row"><button id="refreshOps">به‌روزرسانی وضعیت</button><button class="primary" id="downloadBackup">دانلود بکاپ JSON</button></div></section>
<section class="card"><h2>جست‌وجوی کاربر</h2><div class="row"><input id="query" placeholder="نام کاربر را وارد کن"><button class="primary" id="search">جست‌وجو</button></div><div id="users"></div><div class="row"><button id="bulkEnable" class="primary">فعال‌سازی انتخاب‌شده‌ها</button><button id="bulkDisable" class="danger">غیرفعال‌سازی انتخاب‌شده‌ها</button></div></section>
<section class="card" id="editor"><h2>ویرایش کاربر: <span id="selected"></span></h2>
<div id="summary" class="status"></div>
<div class="row">
<div class="field"><label for="enabled">وضعیت اتصال</label><select id="enabled"><option value="true">فعال</option><option value="false">غیرفعال</option></select></div>
<div class="field"><label for="extendDays">تمدید (روز؛ صفر = بدون تغییر)</label><input id="extendDays" type="number" min="0" max="36500" value="0"></div>
</div>
<div class="row">
<div class="field"><label for="quotaGb">سقف حجم (GB؛ صفر = نامحدود)</label><input id="quotaGb" type="number" min="0" max="100000" step="0.1"></div>
<div class="field"><label for="maxConn">حداکثر اتصال هم‌زمان (۱ تا ۶۴)</label><input id="maxConn" type="number" min="1" max="64"></div>
</div>
<div class="field"><label for="note">یادداشت</label><textarea id="note" rows="2" maxlength="500"></textarea></div>
<div class="row"><button class="primary" id="save">ذخیره تغییرات</button><button class="danger" id="reset">صفرکردن مصرف ثبت‌شده</button></div>
<div class="status" id="subLink"></div><div id="message"></div>
</section>
<section class="card"><h2>پشتیبانی و تیکت‌ها</h2><button id="loadTickets">بارگذاری تیکت‌ها</button><div id="tickets"></div></section>
<section class="head"><div class="muted">Created by MASTER YOUSEF · <a class="link" href="https://t.me/Kmnbvczx0090">Support</a> · <a class="link" href="https://t.me/vpnstan1">Channel</a></div></section>
</main>
<script>
(function(){
"use strict";
var current=null;
var $=function(id){return document.getElementById(id);};
function say(t){$("message").textContent=t||"";}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
async function post(path,data){
 var r=await fetch(path,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify(data||{})});
 var j=await r.json().catch(function(){return {};});
 if(!r.ok)throw new Error(j.error||("HTTP "+r.status));
 return j;
}
async function refreshOps(){try{var h=await fetch("/_my/api/health",{credentials:"same-origin"}).then(function(r){return r.json();});$("health").textContent="Worker: "+(h.ok?"پاسخ‌گو":"نامشخص")+" · KV: "+(h.kvBound?(h.kvReadable?"خواندن موفق":"خواندن ناموفق"):"متصل نیست");var u=await post("/_my/api/usage",{});$("usage").textContent="مصرف ثبت‌شده: "+(u.usedBytes/1073741824).toFixed(3)+" GB · مجموع سقف‌ها: "+(u.quotaBytes/1073741824).toFixed(2)+" GB · کاربران دارای مصرف: "+u.usersWithUsage;}catch(e){$("health").textContent="بررسی ناموفق: "+e.message;}}
async function loadTickets(){try{var j=await post("/_my/api/tickets",{});var host=$("tickets");host.innerHTML="";(j.tickets||[]).slice().reverse().forEach(function(t){var card=document.createElement("div");card.className="user";var title=document.createElement("b");title.textContent="#"+t.id+" · "+t.user+" · "+t.status;card.appendChild(title);(t.messages||[]).forEach(function(m){var line=document.createElement("small");line.textContent=(m.from==="admin"?"مدیر: ":"کاربر: ")+m.text;card.appendChild(line);});if(t.status==="open"){var input=document.createElement("textarea");input.rows=2;input.placeholder="پاسخ مدیر...";card.appendChild(input);var actions=document.createElement("div");actions.className="row";var reply=document.createElement("button");reply.textContent="ارسال پاسخ";reply.onclick=async function(){if(!input.value.trim())return;say("در حال ارسال پاسخ...");try{await post("/_my/api/ticket/reply",{id:t.id,text:input.value,close:false});say("پاسخ ارسال شد.");loadTickets();}catch(e){say("خطا: "+e.message);}};var close=document.createElement("button");close.className="danger";close.textContent="پاسخ و بستن";close.onclick=async function(){if(!input.value.trim())return;try{await post("/_my/api/ticket/reply",{id:t.id,text:input.value,close:true});say("تیکت بسته شد.");loadTickets();}catch(e){say("خطا: "+e.message);}};actions.appendChild(reply);actions.appendChild(close);card.appendChild(actions);}host.appendChild(card);});if(!(j.tickets||[]).length)host.textContent="تیکتی ثبت نشده است.";}catch(e){say("بارگذاری تیکت‌ها ناموفق: "+e.message);}}
async function bulkStatus(action){
 var names=Array.prototype.slice.call(document.querySelectorAll(".bulk-user:checked")).map(function(el){return el.value;});
 if(!names.length){say("ابتدا حداقل یک کاربر را انتخاب کن.");return;}
 if(!confirm("این عملیات روی "+names.length+" کاربر اعمال شود؟"))return;
 say("در حال اجرای عملیات گروهی...");
 try{var j=await post("/_my/api/users/bulk-status",{action:action,names:names});say("عملیات انجام شد؛ تأییدشده: "+j.verified+" · پیدا‌نشده: "+j.missing);await search();}
 catch(e){say("عملیات گروهی ناموفق: "+e.message);}
}
async function search(){
 say("در حال دریافت فهرست...");
 try{
  var j=await post("/_my/api/users",{q:$("query").value||""});
  $("users").innerHTML="";
  (j.users||[]).forEach(function(u){
   var card=document.createElement("div");card.className="user";
   var check=document.createElement("input");check.type="checkbox";check.className="bulk-user";check.value=u.name;check.setAttribute("aria-label","انتخاب "+u.name);check.style.width="auto";check.style.marginLeft="10px";
   var b=document.createElement("button");b.type="button";b.className="user-open";
   var state=u.enabled?(u.expiry&&u.expiry<Date.now()?"منقضی":"فعال"):"غیرفعال";
   b.innerHTML="<b>"+esc(u.name)+"</b><small>"+state+" · حجم "+(u.quota?(u.used/1073741824).toFixed(2)+"/"+(u.quota/1073741824).toFixed(1)+" GB":"نامحدود")+"</small>";
   b.onclick=function(){loadUser(u.name);};card.appendChild(check);card.appendChild(b);$("users").appendChild(card);
  });
  if(!(j.users||[]).length)$("users").textContent="کاربری پیدا نشد.";
  say("فهرست به‌روز شد.");
 }catch(e){say("خطا: "+e.message);}
}
async function loadUser(name){
 say("در حال خواندن اطلاعات...");
 try{
  var j=await post("/_my/api/user/detail",{name:name});current=j.user;
  $("selected").textContent=current.name;
  $("enabled").value=String(!!current.enabled);
  $("extendDays").value="0";
  $("quotaGb").value=current.quota?(current.quota/1073741824).toFixed(2):"0";
  $("maxConn").value=current.maxConn||10;
  $("note").value=current.note||"";
  $("summary").textContent="مصرف ثبت‌شده: "+(current.used/1073741824).toFixed(3)+" GB · انقضا: "+(current.expiry?new Date(current.expiry).toLocaleString("fa-IR"):"نامحدود");
  $("subLink").innerHTML=current.subUrl?"لینک اشتراک: <a class='link' href='"+esc(current.subUrl)+"'>"+esc(current.subUrl)+"</a>":"لینک اشتراک موجود نیست.";
  $("editor").style.display="block";say("اطلاعات کاربر بارگذاری شد.");
 }catch(e){say("خطا: "+e.message);}
}
$("buildConfigs").onclick=async function(){
 say("در حال اعتبارسنجی ورودی‌ها...");
 var payload={name:$("cfgName").value,host:$("cfgHost").value,port:Number($("cfgPort").value),uuid:$("cfgUuid").value,password:$("cfgPassword").value,sni:$("cfgSni").value,wsHost:$("cfgWsHost").value,wsPath:$("cfgWsPath").value,method:$("cfgMethod").value,tls:$("cfgTls").value==="true"};
 var locationLines=$("cfgLocations").value.split(String.fromCharCode(10)).map(function(line){return line.trim();}).filter(Boolean);
 if(locationLines.length){
  if(locationLines.length>8){say("حداکثر ۸ موقعیت وارد کن.");return;}
  payload.locations=locationLines.map(function(line){var parts=line.split(":");return {host:parts[0].trim(),port:Number(parts[1]||payload.port)};});
 }

 try{var result=await post("/_my/api/config/preview",payload);var c=result.configs;$("configOutput").textContent="VLESS:\\n"+c.vless+"\\n\\nTrojan:\\n"+c.trojan+"\\n\\nShadowsocks:\\n"+c.shadowsocks+"\\n\\nBase64 Subscription:\\n"+c.subscriptionBase64+"\\n\\nClash YAML:\\n"+c.clashYaml+"\\n\\n"+c.notice;say((c.locations||1)+" موقعیت پیش‌نمایش ساخته شد؛ اتصال واقعی هنوز تست نشده است.");}
 catch(e){$("configOutput").textContent="خطا: "+e.message;say("ساخت لینک ناموفق بود.");}
};
$("copyConfigs").onclick=async function(){try{await navigator.clipboard.writeText($("configOutput").textContent);say("خروجی‌ها کپی شدند.");}catch(e){say("کپی خودکار در این مرورگر در دسترس نیست؛ متن خروجی را انتخاب و کپی کن.");}};
$("search").onclick=search;$("bulkEnable").onclick=function(){bulkStatus("enable");};$("bulkDisable").onclick=function(){bulkStatus("disable");};
$("refreshOps").onclick=refreshOps;
$("loadTickets").onclick=loadTickets;
function bytesToB64(value){
 var bytes=value instanceof Uint8Array?value:new Uint8Array(value),binary="";
 for(var i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
 return btoa(binary);
}
$("downloadBackup").onclick=async function(){
 try{
  if(!window.crypto||!window.crypto.subtle)throw new Error("مرورگر از رمزگذاری امن پشتیبانی نمی‌کند.");
  var password=prompt("برای رمزگذاری فایل پشتیبان، یک رمز قوی حداقل ۱۲ کاراکتری وارد کن:");
  if(password===null)return;
  if(password.length<12)throw new Error("رمز پشتیبان باید حداقل ۱۲ کاراکتر باشد.");
  var confirmPassword=prompt("رمز پشتیبان را دوباره وارد کن:");
  if(confirmPassword!==password)throw new Error("تکرار رمز یکسان نیست.");
  say("در حال دریافت و رمزگذاری بکاپ...");
  var r=await fetch("/_my/api/backup/export",{credentials:"same-origin",cache:"no-store"});
  if(!r.ok)throw new Error("HTTP "+r.status);
  var payload=await r.json(),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  var material=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveKey"]);
  var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:310000,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["encrypt"]);
  var cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,new TextEncoder().encode(JSON.stringify(payload)));
  var envelope={format:"wolf-encrypted-backup-v1",kdf:"PBKDF2-SHA-256",iterations:310000,cipher:"AES-256-GCM",salt:bytesToB64(salt),iv:bytesToB64(iv),data:bytesToB64(cipher)};
  var blob=new Blob([JSON.stringify(envelope)],{type:"application/json"});
  var a=document.createElement("a"),objectUrl=URL.createObjectURL(blob);a.href=objectUrl;a.download="wolf-encrypted-backup.json";a.click();
  setTimeout(function(){URL.revokeObjectURL(objectUrl);},1000);
  say("بکاپ رمزگذاری‌شده دانلود شد. رمز را جداگانه و امن نگه دار.");
 }catch(e){say("تهیه بکاپ ناموفق: "+e.message);}
};
$("query").addEventListener("keydown",function(e){if(e.key==="Enter")search();});
$("save").onclick=async function(){
 if(!current)return;
 var days=Number($("extendDays").value),gb=Number($("quotaGb").value),conn=Number($("maxConn").value);
 if(!Number.isInteger(days)||days<0||days>36500||!Number.isFinite(gb)||gb<0||gb>100000||!Number.isInteger(conn)||conn<1||conn>64){say("مقادیر واردشده معتبر نیستند.");return;}
 say("در حال ذخیره...");
 try{
  var j=await post("/_my/api/user/update",{name:current.name,enabled:$("enabled").value==="true",extendDays:days,quotaGb:gb,maxConn:conn,note:$("note").value});
  current=j.user;await loadUser(current.name);say("تغییرات ذخیره و دوباره‌خوانی شد.");
 }catch(e){say("ذخیره ناموفق: "+e.message);}
};
$("reset").onclick=async function(){
 if(!current||!confirm("مصرف ثبت‌شده این کاربر صفر شود؟"))return;
 say("در حال صفرکردن مصرف...");
 try{await post("/_my/api/user/reset-usage",{name:current.name});await loadUser(current.name);say("مصرف ثبت‌شده صفر شد.");}
 catch(e){say("خطا: "+e.message);}
};
search();refreshOps();loadTickets();
})();
</script></body></html>`;
}
