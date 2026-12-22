#!/usr/bin/env node
'use strict';

// Static release gate only. It does not test live login, user creation,
// subscriptions, QR generation, traffic accounting, or client connectivity.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const worker = read('panel-silence-worker.js');
const css = read('branding/wolf-ui.css');
const wrangler = read('wrangler.toml');
const managePage = read('modules/wolf-manage-page.js');
const capabilityRoutes = read('modules/wolf-capability-routes.js');
const pagesBuild = read('scripts/build-pages.js');
const packageJson = JSON.parse(read('package.json'));
const rootPage = read('index.html');
const publicPage = read('public/index.html');

const checks = [
  ['Worker default export exists', worker.includes('export{sn as default}')],
  ['LiveCounter Durable Object class exists', worker.includes('export class LiveCounter')],
  ['HTML branding hook exists', worker.includes('function rewriteHtml(body)')],
  ['Login CSS injection hook exists', worker.includes('WOLF_LOGIN_CSS')],
  ['Core WOLF CSS injection hook exists', worker.includes('WOLF_CSS')],
  ['Official WOLF creator credit exists', worker.includes('Created by MASTER YOUSEF') && css.includes('ساخته و توسعه توسط MASTER YOUSEF')],
  ['No legacy POMP NET or Mohammad branding remains', !/pomp\s*net|mohammad/i.test(worker) && !/pomp\s*net|mohammad/i.test(css)],
  ['All ten official WOLF config names are present', [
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
  ].every(name => worker.includes(name))],
  ['Legacy Telegram channel redirects to official WOLF channel', worker.includes("body = body.split('https://t.me/SUKOT1344').join('https://t.me/vpnstan1');")],
  ['Official support link is injected separately', worker.includes('https://t.me/Kmnbvczx0090')],
  ['Official Telegram channel is configured', wrangler.includes('TELEGRAM_CHANNEL = \"https://t.me/vpnstan1\"')],
  ['Official support is configured separately', wrangler.includes('SUPPORT_URL = \"https://t.me/Kmnbvczx0090\"')],
  ['Mobile layout rules exist', css.includes('@media (max-width: 640px)')],
  ['Subscription page uses WOLF palette', css.includes('html.wolf-sub-page') && css.includes('--blue: #b52c38;') && css.includes('--cyan: #e7bd63;')],
  ['Reduced-motion accessibility exists', css.includes('prefers-reduced-motion: reduce')],
  ['Premium WOLF command visual layer exists', css.includes('WOLF SIGNATURE COMMAND EXPERIENCE') && css.includes('--wolf-forge-light: #ffe6ad;')],
  ['WOLF forge pulse animation exists', css.includes('@keyframes wolfForgePulse')],
  ['Mobile command layout is present', css.includes('@media (max-width: 760px)')],
  ['Signature UI V2 dashboard theme exists', css.includes('MASTER YOUSEF WOLF — SIGNATURE UI V2') && css.includes('--wolf-v2-gold-bright: #ffebbd;')],
  ['Signature UI V2 subscription page theme exists', css.includes('html.wolf-sub-page :is(.card,.panel,.box,.sub-card,#subcard)')],
  ['Signature UI V2 mobile layout exists', css.includes('@media (max-width: 760px)') && css.includes('max-width: 100% !important;')],
  ['Subscription URLs normalize a full PUBLIC_URL without double https prefix', worker.includes("const publicHost = (env.PUBLIC_URL || new URL(req.url).host).toString().trim()") && worker.includes("const pubUrl = (env.PUBLIC_URL || url.host).toString().trim()")],
  ['Worker main points to the existing core', wrangler.includes('main = "panel-silence-worker.js"')],
  ['KV binding is configured', wrangler.includes('[[kv_namespaces]]') && wrangler.includes('binding = "KV"')],
  ['LiveCounter binding is configured', wrangler.includes('name = "LiveCounter"') && wrangler.includes('class_name = "LiveCounter"')],
  ['WOLF management page module exists', managePage.includes('function wolfManagePageHTML') && managePage.includes('noindex,nofollow')],
  ['Additive user detail and update routes exist', capabilityRoutes.includes("path === '/_my/api/user/detail'") && capabilityRoutes.includes("path === '/_my/api/user/update'")],
  ['Usage reset is admin-gated and read-back verified', capabilityRoutes.includes("path === '/_my/api/user/reset-usage'") && capabilityRoutes.includes("if (!admin) return jout({error:'unauthorized'}, 401);") && capabilityRoutes.includes('Number(saved.used)!==0')],
  ['No user deletion route was added', !capabilityRoutes.includes('delete-user') && !capabilityRoutes.includes('users.splice')],
  ['Health endpoint reports KV read status', capabilityRoutes.includes("path === '/_my/api/health'") && capabilityRoutes.includes('kvReadable:kvReadable')],
  ['Usage summary reads actual panel_users.used values', capabilityRoutes.includes("path === '/_my/api/usage'") && capabilityRoutes.includes("source:'panel_users.used'")],
  ['Backup export is admin-only and read-only', capabilityRoutes.includes("path === '/_my/api/backup/export'") && capabilityRoutes.includes("if (!admin) return new Response('Unauthorized'") && capabilityRoutes.includes("format:'wolf-backup-v1'")],
  ['Browser backup download uses PBKDF2 and AES-GCM encryption', managePage.includes('PBKDF2-SHA-256') && managePage.includes('AES-GCM') && managePage.includes('wolf-encrypted-backup-v1')],
  ['Management page exposes usage and backup controls', managePage.includes('refreshOps') && managePage.includes('downloadBackup') && managePage.includes('/_my/api/backup/export')],
  ['Management page includes ticket reply and close controls', managePage.includes('loadTickets') && managePage.includes('/_my/api/ticket/reply') && managePage.includes('close:true')],
  ['Management page exposes bulk user activation and deactivation controls', managePage.includes('bulkEnable') && managePage.includes('bulkDisable') && managePage.includes('/_my/api/users/bulk-status')],
  ['Authenticated protocol preview route validates inputs', capabilityRoutes.includes("path === '/_my/api/config/preview'") && capabilityRoutes.includes('wolfBuildProtocolPreview') && capabilityRoutes.includes("if (!admin) return jout({error:'unauthorized'}, 401);")],
  ['Protocol preview supports VLESS, Trojan and Shadowsocks URI formats', capabilityRoutes.includes("'vless://'") && capabilityRoutes.includes("'trojan://'") && capabilityRoutes.includes("'ss://'")],
  ['Protocol preview exports Base64 subscriptions and Clash YAML', capabilityRoutes.includes('subscriptionBase64') && capabilityRoutes.includes('clashYaml') && managePage.includes('subscriptionBase64') && managePage.includes('clashYaml')],
  ['Multi-location preview is capped at eight endpoints', capabilityRoutes.includes('input.locations.length>8') && managePage.includes('cfgLocations') && managePage.includes('حداکثر ۸ موقعیت')],
  ['Management page exposes protocol preview without claiming node provisioning', managePage.includes('buildConfigs') && managePage.includes('/_my/api/config/preview') && managePage.includes('سرور یا نود ایجاد نمی‌کند')],
  ['Management page provides a copy action for generated configs', managePage.includes('copyConfigs') && managePage.includes('navigator.clipboard.writeText')],
  ['Cloudflare Pages build command generates static entry output', packageJson.scripts.build === 'node scripts/build-pages.js' && pagesBuild.includes("['public', 'dist', 'build']") && pagesBuild.includes('index.html')],
  ['Static Pages entry points target the existing Worker and WOLF support', rootPage.includes('master-yousef-wolf.g7781222.workers.dev') && publicPage.includes('master-yousef-wolf.g7781222.workers.dev') && rootPage.includes('t.me/Kmnbvczx0090')]
];

let failed = false;
for (const [label, ok] of checks) {
  process.stdout.write((ok ? 'PASS  ' : 'FAIL  ') + label + '\n');
  if (!ok) failed = true;
}
if (failed) process.exit(1);
process.stdout.write('Static release checks passed. Live runtime tests are still required.\n');
