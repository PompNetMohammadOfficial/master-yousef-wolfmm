#!/usr/bin/env node
'use strict';

// Cloudflare Pages compatibility entry for the Worker-hosted WOLF application.
// Pages must forward every requested route to the canonical Worker, not show an empty project shell.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const workerOrigin = 'https://master-yousef-wolf.g7781222.workers.dev';
const html = "<!doctype html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#08090f\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>MASTER YOUSEF WOLF</title>\n<style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 0%,#25183c,transparent 42%),#08090f;color:#f4f0e8;font:16px system-ui,Tahoma,sans-serif}\nmain{width:min(620px,100%);padding:30px;border:1px solid #55452d;border-radius:24px;background:#111522ef;box-shadow:0 20px 70px #0008;text-align:center}\nh1{color:#e7bd63;font-size:clamp(24px,6vw,38px);margin:0 0 12px}p{color:#c4c8d3;line-height:2}\na{display:inline-flex;justify-content:center;align-items:center;margin:8px;padding:13px 20px;border-radius:12px;text-decoration:none;font-weight:700}\n.primary{background:linear-gradient(135deg,#8b6425,#4a3619);color:#fff3d4;border:1px solid #e7bd63}\n.secondary{border:1px solid #3c4963;color:#dce7ff;background:#111b2d}\nsmall{display:block;color:#9da6b8;margin-top:18px}\n</style>\n<script>\n(function(){\n  var workerOrigin='https://master-yousef-wolf.g7781222.workers.dev';\n  var destination=new URL(location.pathname+location.search+location.hash,workerOrigin);\n  location.replace(destination.href);\n})();\n</script>\n</head>\n<body><main>\n<h1>🐺 MASTER YOUSEF WOLF</h1>\n<p>در حال انتقال امن به پنل اصلی WOLF… اگر انتقال خودکار انجام نشد، از دکمهٔ ورود استفاده کن.</p>\n<a class=\"primary\" href=\"https://master-yousef-wolf.g7781222.workers.dev/\">ورود مستقیم به پنل WOLF</a>\n<a class=\"secondary\" href=\"https://t.me/Kmnbvczx0090\">پشتیبانی</a>\n<a class=\"secondary\" href=\"https://t.me/vpnstan1\">کانال رسمی</a>\n<small>Created by MASTER YOUSEF</small>\n</main></body></html>\n"
  .replaceAll('__WOLF_WORKER_ORIGIN__', workerOrigin);

const targets = ['public', 'dist', 'build'];
for (const target of targets) {
  const dir = path.join(root, target);
  fs.mkdirSync(dir, { recursive: true });
  const output = path.join(dir, 'index.html');
  fs.writeFileSync(output, html, 'utf8');
  const written = fs.readFileSync(output, 'utf8');
  if (!written.includes(workerOrigin) || !written.includes('location.replace(destination.href)')) {
    throw new Error('Pages entry verification failed: Worker redirect is missing.');
  }
}
fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
const rootOutput = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!rootOutput.includes(workerOrigin) || !rootOutput.includes('location.replace(destination.href)')) {
  throw new Error('Root entry verification failed: Worker redirect is missing.');
}
process.stdout.write('PASS: Pages root and all static output directories forward routes to the canonical WOLF Worker.\\n');
