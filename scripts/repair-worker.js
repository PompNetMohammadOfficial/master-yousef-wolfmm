#!/usr/bin/env node
'use strict';

// Narrow, verified repairs for the WOLF Worker source.
// Refuse to modify the file if its expected structure has changed.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'panel-silence-worker.js');
const cssFile = path.join(root, 'branding', 'wolf-ui.css');
let source = fs.readFileSync(file, 'utf8');
const css = fs.readFileSync(cssFile, 'utf8');

const capabilityPageFile = path.join(root, 'modules', 'wolf-manage-page.js');
const capabilityRoutesFile = path.join(root, 'modules', 'wolf-capability-routes.js');
const capabilityPage = fs.readFileSync(capabilityPageFile, 'utf8');
const capabilityRoutes = fs.readFileSync(capabilityRoutesFile, 'utf8');

let changed = false;

const lines = source.split(/\r?\n/);
const start = lines.findIndex((line) => line.startsWith('  const WOLF_JS = "'));
if (start < 0) throw new Error('Expected WOLF_JS string was not found; refusing to modify source.');

const marker = "ساخته شده با قدرت توسط مستر یوسف";
const markerNew = "ساخته و توسعه توسط MASTER YOUSEF";
const footer = lines[start].includes(marker) || lines[start].includes(markerNew)
  ? start
  : lines.findIndex((line, index) => index > start && (line.includes(marker) || line.includes(markerNew)));
if (footer < 0) throw new Error('Expected MASTER YOUSEF footer marker was not found; refusing to modify source.');

const next = lines[footer + 1] || '';
if (!next.includes('wolf-foot-sub') || !next.trimStart().startsWith('+')) {
  throw new Error('Unexpected line after WOLF_JS footer; refusing to modify source.');
}
if (lines[footer].endsWith('\\')) {
  // Already repaired.
} else if (lines[footer].endsWith("'")) {
  lines[footer] += '\\';
  changed = true;
} else {
  throw new Error('Footer line does not end at the expected string boundary; refusing to modify source.');
}
source = lines.join('\n');
if (source.includes(marker)) {
  source = source.replaceAll(marker, markerNew);
  changed = true;
}
source = source.replaceAll('Created by MASTER YOUSEF WOLF', 'Created by MASTER YOUSEF');

// Normalize PUBLIC_URL before constructing subscription links.
// wrangler.toml stores a full https:// URL; prefixing it again produced
// malformed https://https://... links in Telegram and dashboard flows.
const botSubUrlOld = "    const subUrl = nosub ? '(بدون ساب)' : ('https://'+env.PUBLIC_URL+'/sub?token='+subToken);";
const botSubUrlNew = "    const publicHost = (env.PUBLIC_URL || new URL(req.url).host).toString().trim().replace(/^https?:\\/\\//i, '').replace(/\\/+$/, '');\n    const subUrl = nosub ? '(بدون ساب)' : ('https://' + publicHost + '/sub?token=' + subToken);";
if (source.includes(botSubUrlOld)) {
  source = source.replace(botSubUrlOld, botSubUrlNew);
  changed = true;
} else if (!source.includes("const publicHost = (env.PUBLIC_URL || new URL(req.url).host)")) {
  throw new Error('Telegram subscription URL expression changed; refusing an unverified rewrite.');
}

const apiSubUrlOld = "    const pubUrl = env.PUBLIC_URL || url.host;";
const apiSubUrlNew = "    const pubUrl = (env.PUBLIC_URL || url.host).toString().trim().replace(/^https?:\\/\\//i, '').replace(/\\/+$/, '');";
if (source.includes(apiSubUrlOld)) {
  source = source.replace(apiSubUrlOld, apiSubUrlNew);
  changed = true;
} else if (!source.includes("const pubUrl = (env.PUBLIC_URL || url.host).toString().trim()")) {
  throw new Error('Dashboard subscription URL expression changed; refusing an unverified rewrite.');
}
// Keep the public channel and support account separate.
const officialChannelLine = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/vpnstan1');";
const incorrectSupportMapping = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/Kmnbvczx0090');";
if (source.includes(incorrectSupportMapping)) {
  source = source.replace(incorrectSupportMapping, officialChannelLine);
  changed = true;
} else if (!source.includes(officialChannelLine)) {
  throw new Error('Expected official Telegram channel mapping was not found; refusing to modify source.');
}

// Add a separate visible support link without changing authentication or routes.
const supportAnchorLine = "    if (!body.includes('https://t.me/Kmnbvczx0090')) body = body.replace('</body>', '<a href=\"https://t.me/Kmnbvczx0090\" target=\"_blank\" rel=\"noopener\" aria-label=\"MASTER YOUSEF WOLF Support\" style=\"position:fixed;bottom:16px;left:16px;z-index:2147483000;padding:10px 14px;border:1px solid rgba(231,189,99,.55);border-radius:999px;background:rgba(10,12,18,.92);color:#ffe6ad;font:700 12px system-ui;text-decoration:none\">Support · MASTER YOUSEF</a></body>');";
if (!source.includes(supportAnchorLine)) {
  const channelSourceLine = '    ' + officialChannelLine;
  if (!source.includes(channelSourceLine)) throw new Error('Channel rewrite insertion point changed; refusing to add support link.');
  source = source.replace(channelSourceLine, channelSourceLine + '\n' + supportAnchorLine);
  changed = true;
}

// Remove all legacy upstream creator strings from every generated Worker template.
const legacyCreatorPattern = /Pomp Net Mohammad/gi;
const legacyCreatorCount = (source.match(legacyCreatorPattern) || []).length;
if (legacyCreatorCount > 0) {
  source = source.replace(legacyCreatorPattern, 'MASTER YOUSEF WOLF');
  changed = true;
}
if (/Pomp Net|Mohammad/i.test(source)) {
  throw new Error('Legacy upstream branding remains after replacement; refusing to publish.');
}
if (!source.includes('Created by MASTER YOUSEF')) {
  throw new Error('MASTER YOUSEF creator credit was not found after replacement.');
}

// Use the ten owner-approved WOLF names when creating new panel configurations.
const wolfConfigNames = [
  '𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🐺 𝐖𝐎𝐋𝐅 𝐕𝐈𝐏',
  '🔥 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | ⚡',
  '🐺 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 👑',
  '💎 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🚀',
  '🩸 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🦅',
  '⚜️ 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🔱',
  '🌌 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | ✨',
  '🖤 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🐉',
  '⚡ 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 🔥',
  '🏆 𝐌𝐀𝐒𝐓𝐄𝐑 𝐘𝐎𝐔𝐒𝐄𝐅 | 👑'
];
const oldProxyPrompt = "      var name = prompt('اسم پروکسی جدید:'); if (!name) return;";
const configNameLiterals = wolfConfigNames.map((name) => "'" + name.replace(/\\\\/g, "\\\\\\\\").replace(/'/g, "\\\\'") + "'").join(', ');
const newProxyPrompt = "      var wolfConfigNames = [" + configNameLiterals + "]; var choice = prompt('شماره نام کانفیگ را انتخاب کن (1 تا 10):\\\\n' + wolfConfigNames.map(function(n,i){ return (i+1)+'. '+n; }).join('\\\\n'), '1'); if (choice === null) return; var selected = parseInt(choice, 10) - 1; if (!Number.isInteger(selected) || selected < 0 || selected >= wolfConfigNames.length) { toast('شماره کانفیگ باید بین 1 تا 10 باشد'); return; } var name = wolfConfigNames[selected];";
if (source.includes(oldProxyPrompt)) {
  source = source.replace(oldProxyPrompt, newProxyPrompt);
  changed = true;
} else if (!wolfConfigNames.every((name) => source.includes(name))) {
  throw new Error('Expected proxy creation prompt changed; refusing to inject WOLF config names.');
}

// Keep the public channel and support contact distinct.
if (!source.includes("https://t.me/vpnstan1")) {
  throw new Error('Official Telegram channel URL is missing; refusing to modify source.');
}
if (!source.includes("https://t.me/Kmnbvczx0090")) {
  throw new Error('Official WOLF support URL was not inserted into rewriteHtml; refusing to modify source.');
}

// Inject a separate CSS asset into the existing HTML response pipeline.
// The original dashboard logic, authentication, routes and subscription code stay untouched.
const rewriteMarker = '  function rewriteHtml(body){';
if (!source.includes(rewriteMarker)) {
  throw new Error('Expected rewriteHtml insertion point was not found; refusing to modify source.');
}
const declarationPrefix = '  const WOLF_LOGIN_CSS = ';
const declaration = declarationPrefix + JSON.stringify(css) + ';';
if (source.includes(declarationPrefix)) {
  const declarationStart = source.indexOf(declarationPrefix);
  const declarationEnd = source.indexOf('\n', declarationStart);
  if (declarationEnd < 0) throw new Error('WOLF_LOGIN_CSS declaration is incomplete.');
  const current = source.slice(declarationStart, declarationEnd);
  if (current !== declaration) {
    source = source.slice(0, declarationStart) + declaration + source.slice(declarationEnd);
    changed = true;
  }
} else {
  source = source.replace(rewriteMarker, declaration + '\n\n' + rewriteMarker);
  changed = true;
}

const oldInjection = "'<style id=\"wolf-brand-css\">' + WOLF_CSS + '</style>'";
const newInjection = "'<style id=\"wolf-brand-css\">' + WOLF_CSS + WOLF_LOGIN_CSS + '</style>'";
if (source.includes(oldInjection)) {
  source = source.replace(oldInjection, newInjection);
  changed = true;
} else if (!source.includes(newInjection)) {
  throw new Error('Expected brand CSS injection point was not found; refusing to modify source.');
}


const manageDispatchOld = "if (p === '/_my/status' || p === '/_my/banner' || p === '/_my/tgbot' || p.indexOf('/_my/api/') === 0 || p.indexOf('/_my/view/') === 0){";
const manageDispatchNew = "if (p === '/_my/manage' || p === '/_my/status' || p === '/_my/banner' || p === '/_my/tgbot' || p.indexOf('/_my/api/') === 0 || p.indexOf('/_my/view/') === 0){";
if (source.includes(manageDispatchOld)) {
  source = source.replace(manageDispatchOld, manageDispatchNew);
  changed = true;
} else if (!source.includes("p === '/_my/manage'")) {
  throw new Error('Worker route dispatch insertion point changed; refusing to expose the WOLF management page.');
}

const managePageMarker = 'function wolfManagePageHTML(){';
const manageRouterMarker = 'async function handleMyRoute(req, env, ctx, originalFetch){';
if (!source.includes(managePageMarker)) {
  if (!source.includes(manageRouterMarker)) throw new Error('WOLF router insertion point missing; refusing capability injection.');
  source = source.replace(manageRouterMarker, capabilityPage + '\n' + manageRouterMarker);
  changed = true;
}
const manageRoutesMarker = '// WOLF CAPABILITY ROUTES V1';
const manageReturnMarker = '  return null; // not our route';
if (!source.includes(manageRoutesMarker)) {
  if (!source.includes(manageReturnMarker)) throw new Error('WOLF capability route insertion point missing; refusing capability injection.');
  source = source.replace(manageReturnMarker, capabilityRoutes + '\n' + manageReturnMarker);
  changed = true;
}

if (changed) {
  fs.writeFileSync(file, source, 'utf8');
  process.stdout.write('Applied verified WOLF source repair and admin/login visual layer.\n');
} else {
  process.stdout.write('WOLF source repair and admin/login visual layer already applied.\n');
}
