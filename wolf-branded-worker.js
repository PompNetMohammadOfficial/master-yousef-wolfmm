import core from "./vendor/wolf-core/worker.js";

const REPOSITORY = "https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF";
const CHANNEL = "https://t.me/vpnstan1";
const SUPPORT = "https://t.me/Kmnbvczx0090";

const WOLF_ICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"640\" height=\"640\" viewBox=\"0 0 640 640\">\n<defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff1bd\"/><stop offset=\".48\" stop-color=\"#c7a45b\"/><stop offset=\"1\" stop-color=\"#7b101b\"/></linearGradient><radialGradient id=\"bg\"><stop stop-color=\"#292326\"/><stop offset=\"1\" stop-color=\"#08090c\"/></radialGradient></defs>\n<rect width=\"640\" height=\"640\" rx=\"96\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"320\" r=\"258\" fill=\"none\" stroke=\"#9e2029\" stroke-width=\"5\"/><circle cx=\"320\" cy=\"320\" r=\"238\" fill=\"none\" stroke=\"#b9954f\" stroke-opacity=\".65\" stroke-width=\"2\"/>\n<path d=\"M206 180 158 93 273 145 320 119 367 145 482 93 434 180 455 297 424 438 320 525 216 438 185 297Z\" fill=\"#111318\" stroke=\"url(#g)\" stroke-width=\"12\" stroke-linejoin=\"round\"/>\n<path d=\"M207 191 251 235 285 290 260 366 320 438 380 366 355 290 389 235 433 191 404 310 385 390 320 470 255 390 236 310Z\" fill=\"#d2d0cb\" opacity=\".14\"/>\n<path d=\"M207 191 251 235 285 290 260 366 320 438 380 366 355 290 389 235 433 191 404 310 385 390 320 470 255 390 236 310Z\" fill=\"none\" stroke=\"#c7a45b\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n<path d=\"M252 295 296 313 280 333 244 324Z M388 295 344 313 360 333 396 324Z\" fill=\"#e52b36\"/><path d=\"M294 377 320 360 346 377 320 405Z\" fill=\"#c7a45b\"/>\n<path d=\"M230 135 252 83 285 126 320 68 355 126 388 83 410 135 380 155 260 155Z\" fill=\"#111318\" stroke=\"url(#g)\" stroke-width=\"9\" stroke-linejoin=\"round\"/><path d=\"M253 139H387\" stroke=\"#c7a45b\" stroke-width=\"8\"/>\n<text x=\"320\" y=\"565\" fill=\"#f3e5c4\" font-family=\"Arial,sans-serif\" font-size=\"31\" font-weight=\"800\" text-anchor=\"middle\" letter-spacing=\"3\">MASTER YOUSEF WOLF</text><text x=\"320\" y=\"600\" fill=\"#c7a45b\" font-family=\"Arial,sans-serif\" font-size=\"16\" text-anchor=\"middle\" letter-spacing=\"5\">SIGNATURE PANEL</text></svg>";

function brandText(input) {
  return String(input)
    .replaceAll("Z E U S", "MASTER YOUSEF WOLF")
    .replaceAll("ZEUS Panel", "MASTER YOUSEF WOLF")
    .replaceAll("Install ZEUS Panel", "Install MASTER YOUSEF WOLF")
    .replaceAll("راهنمای نصب اپلیکیشن زئوس", "راهنمای نصب اپلیکیشن MASTER YOUSEF WOLF")
    .replaceAll("پنل زئوس", "پنل MASTER YOUSEF WOLF")
    .replaceAll("اپلیکیشن زئوس", "اپلیکیشن MASTER YOUSEF WOLF")
    .replaceAll("پروژه زئوس", "پروژه MASTER YOUSEF WOLF")
    .replaceAll("زئوس", "MASTER YOUSEF WOLF")
    .replaceAll("Zeus-Telegram-Proxy", "MASTER-YOUSEF-WOLF-Telegram-Proxy")
    .replaceAll("Zeus-TG-Proxy", "MASTER-YOUSEF-WOLF-Telegram-Proxy")
    .replaceAll("Zeus-Deployer-Token", "MASTER-YOUSEF-WOLF-Token")
    .replaceAll("Powered by Zeus Panel & TWP-CF", "MASTER YOUSEF WOLF")
    .replaceAll("zeus-pwa-cache-v1", "master-yousef-wolf-pwa-cache-v1")
    .replaceAll("Install ZEUS Panel", "Install MASTER YOUSEF WOLF")
    .replaceAll("پنل زئوس", "پنل MASTER YOUSEF WOLF")
    .replaceAll("اپلیکیشن زئوس", "اپلیکیشن MASTER YOUSEF WOLF")
    .replaceAll("پروژه زئوس", "پروژه MASTER YOUSEF WOLF")
    .replaceAll("زئوس", "MASTER YOUSEF WOLF")
    .replaceAll("ZEUS | ", "MASTER YOUSEF WOLF | ")
    .replaceAll("ZEUS%20%7C%20", "MASTER%20YOUSEF%20WOLF%20%7C%20")
    .replaceAll("ZEUS%20%7C%20", "MASTER%20YOUSEF%20WOLF%20%7C%20")
    .replaceAll("%40ZEUS_PANEL_BOT", "MASTER%20YOUSEF%20WOLF")
    .replaceAll("PANEL_ZEUS@", "MASTER YOUSEF WOLF")
    .replaceAll("@ZEUS_PANEL_BOT", "MASTER YOUSEF WOLF")
    .replaceAll("ZEUS_PANEL_BOT", "MASTER_YOUSEF_WOLF")
    .replaceAll("%E2%9A%A1%40ZEUS_PANEL_BOT", "MASTER%20YOUSEF%20WOLF")
    .replaceAll("Zeus-Telegram-Proxy", "MASTER-YOUSEF-WOLF-Telegram-Proxy")
    .replaceAll("Zeus-TG-Proxy", "MASTER-YOUSEF-WOLF-Telegram-Proxy")
    .replaceAll("Powered by Zeus Panel & TWP-CF", "MASTER YOUSEF WOLF")
    .replaceAll("https://github.com/panel-zeus/Z-E-U-S", REPOSITORY)
    .replaceAll("https://t.me/PANEL_ZEUS", CHANNEL)
    .replaceAll("https://t.me/ZEUS_PANEL_BOT", SUPPORT)
    .replaceAll("https://t.me/boost/PANEL_ZEUS", CHANNEL)
    .replaceAll("Zeus-Deployer-Token", "MASTER-YOUSEF-WOLF-Token")
    .replaceAll("onclick=\"downloadZeusSource()\"","onclick=\"window.open('" + REPOSITORY + "','_blank')\"")
    .replaceAll("دریافت سورس‌کد", "مشاهده سورس در GitHub")
    .replaceAll("راهنمای نصب اپلیکیشن MASTER YOUSEF WOLF", "راهنمای نصب MASTER YOUSEF WOLF")
    .replaceAll("این افراد سودجو با انتشار شایعات بی‌اساس مبنی بر ناامن بودن پنل، در تلاشند تا این پروژه کاملاً رایگان را تخریب کنند و منافع مالی خود را نجات دهند. اما ما تسلیم این کارشکنی‌ها نخواهیم شد.",
      "تمام تغییرات و نسخه‌های پروژه از طریق مخزن رسمی MASTER YOUSEF WOLF در GitHub نگهداری می‌شود.")
    .replaceAll("همراهان گرامی؛ با وجود مسدود شدن مکرر مخازن گیت‌هاب زئوس بر اثر گزارش‌های کذب و مغرضانه <strong>فروشندگان کانفیگ</strong>، ما مخزن جدیدی را برای دسترسی شما ایجاد کرده‌ایم؛ هرچند متاسفانه احتمال مسدود شدن مجدد آن همچنان وجود دارد.",
      "به پنل رسمی MASTER YOUSEF WOLF خوش آمدید. کد و تغییرات این پروژه در مخزن رسمی GitHub منتشر می‌شود.")
    .replaceAll("ادامه این مسیر پرفراز و نشیب و مقابله با این تخریب‌های سازمان‌یافته، بدون همراهی شما دشوار است. حمایت‌های شما، تنها پشتوانه ما برای زنده نگه داشتن زئوس است.",
      "MASTER YOUSEF WOLF — پنل مدیریت و زیرساخت شبکه با هویت مستقل.")
    .replaceAll("پنل مدیریت پیشرفته کانفیگ و کاربران زئوس", "پنل مدیریت MASTER YOUSEF WOLF")
    .replace(/<div class="text-xs text-gray-600 dark:text-gray-300 mb-4 leading-relaxed font-medium text-justify space-y-2">[\s\S]*?<\/div>/, '<div class="text-xs text-gray-600 dark:text-gray-300 mb-4 leading-relaxed font-medium text-justify space-y-2"><p>به پنل رسمی MASTER YOUSEF WOLF خوش آمدید. این پنل برای مدیریت کاربران و سرویس‌های شبکه طراحی شده است.</p><p>سورس‌کد و تغییرات پروژه در مخزن رسمی GitHub نگهداری می‌شود و وضعیت قابلیت‌ها باید بر اساس تست واقعی اعلام شود.</p><p class="text-amber-600 dark:text-amber-400 font-bold text-center mt-2 border-t border-gray-100 dark:border-amoled-border/50 pt-2.5">MASTER YOUSEF WOLF — توسعه و نگهداری مستقل.</p></div>')
    .replace(/function downloadZeusSource\(\)\s*\{[\s\S]*?\n\}/, "function downloadZeusSource() { window.open('" + REPOSITORY + "','_blank'); }");
}

function copyHeaders(source) {
  const headers = new Headers(source.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  headers.delete("last-modified");
  return headers;
}

function encodeBase64Utf8(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function decodeBase64Utf8(value) {
  const binary = atob(value.trim());
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function brandedManifest() {
  return JSON.stringify({
    name: "MASTER YOUSEF WOLF",
    short_name: "MASTER WOLF",
    description: "پنل مدیریت MASTER YOUSEF WOLF",
    start_url: "/panel",
    scope: "/",
    display: "standalone",
    background_color: "#08090c",
    theme_color: "#9e2029",
    dir: "rtl",
    lang: "fa-IR",
    orientation: "any",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
    ],
    categories: ["utilities", "productivity"]
  });
}

async function transformResponse(request, response) {
  if (response.status === 101 || !response.body) return response;
  const url = new URL(request.url);
  const headers = copyHeaders(response);

  if (["/icon.svg", "/favicon.ico", "/icon.png", "/apple-touch-icon.png"].includes(url.pathname)) {
    headers.set("content-type", "image/svg+xml; charset=utf-8");
    headers.set("cache-control", "public, max-age=86400");
    return new Response(WOLF_ICON, { status: response.status, headers });
  }

  if (url.pathname === "/manifest.json") {
    headers.set("content-type", "application/manifest+json; charset=utf-8");
    headers.set("cache-control", "no-cache");
    return new Response(brandedManifest(), { status: response.status, headers });
  }

  const contentType = (headers.get("content-type") || "").toLowerCase();
  const isHtml = contentType.includes("text/html");
  const isYaml = url.pathname.startsWith("/yaml/");
  const isSubscription = url.pathname.startsWith("/sub/") || url.pathname.startsWith("/feed/");

  if (!isHtml && !isYaml && !isSubscription &&
      !contentType.includes("application/json") &&
      !contentType.includes("javascript") &&
      !contentType.includes("text/plain")) return response;

  let body = await response.text();

  if (isSubscription) {
    try {
      const decoded = decodeBase64Utf8(body);
      if (decoded.includes("vless://") || decoded.includes("trojan://") || decoded.includes("ss://")) {
        body = encodeBase64Utf8(brandText(decoded));
      } else {
        body = brandText(body);
      }
    } catch {
      body = brandText(body);
    }
    const title = "base64:" + encodeBase64Utf8("MASTER YOUSEF WOLF");
    headers.set("Profile-Title", title);
    headers.set("Profile-Web-Page-Url", REPOSITORY);
    headers.set("Support-Url", SUPPORT);
    headers.set("Content-Disposition", 'inline; filename="MASTER-YOUSEF-WOLF-subscription.txt"');
  } else {
    body = brandText(body);
    if (isHtml) {
      const heldBlocks = [];
      body = body.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, block => {
        const index = heldBlocks.push(block) - 1;
        return "__WOLF_HELD_BLOCK_" + index + "__";
      });
      body = body.replace(/>([^<>]+)</g, (match, text) =>
        ">" + text.replaceAll("ZEUS", "MASTER YOUSEF WOLF").replaceAll("زئوس", "MASTER YOUSEF WOLF") + "<");
      body = body.replace(/\b(title|aria-label|alt|placeholder)="([^"]*)"/gi, (match, attr, value) =>
        attr + '="' + value.replaceAll("ZEUS", "MASTER YOUSEF WOLF").replaceAll("زئوس", "MASTER YOUSEF WOLF") + '"');
      body = body.replace(/__WOLF_HELD_BLOCK_(\d+)__/g, (match, index) => heldBlocks[Number(index)] || "");
    }
    if (isYaml) {
      const title = "base64:" + encodeBase64Utf8("MASTER YOUSEF WOLF");
      body = body
        .replace(/^#profile-title:.*$/m, "#profile-title: " + title)
        .replace(/^#profile-web-page-url:.*$/m, "#profile-web-page-url: " + REPOSITORY)
        .replace(/^#support-url:.*$/m, "#support-url: " + SUPPORT);
      headers.set("Profile-Title", title);
      headers.set("Profile-Web-Page-Url", REPOSITORY);
      headers.set("Support-Url", SUPPORT);
    }
  }

  if (isHtml) {
    const scannerStart = body.indexOf('<div id="ip-scanner-modal"');
    const scannerEnd = scannerStart >= 0 ? body.indexOf('<div id="proxy-selector-modal"', scannerStart) : -1;
    if (scannerStart >= 0 && scannerEnd > scannerStart) {
      const safeScanner = '<div id="ip-scanner-modal" class="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/60 opacity-0 pointer-events-none transition-all duration-300 ease-out overscroll-contain"><div class="w-full max-w-lg bg-white dark:bg-amoled-card border border-gray-200 dark:border-amoled-border rounded-md shadow-xl p-6 text-right"><h3 class="font-black text-base text-gray-900 dark:text-white mb-3">اسکن شبکه — MASTER YOUSEF WOLF</h3><p class="text-sm text-gray-600 dark:text-zinc-300 leading-7">این ابزار تا زمان تکمیل بررسی امنیتی غیرفعال است. برای محافظت از دستگاه، هیچ فرمانی برای دریافت و اجرای کد ناشناس از سرور خارجی ارائه نمی‌شود.</p><button type="button" onclick="toggleIpScannerModal(false)" class="mt-5 w-full py-2.5 border border-amber-500 text-amber-600 dark:text-amber-400 font-bold rounded-lg">بستن</button></div></div>';
      body = body.slice(0, scannerStart) + safeScanner + body.slice(scannerEnd);
    }
    body = body.replace(/<button\b[^>]*onclick="copyScannerCode\([\s\S]*?<\/button>/gi,
      '<button type="button" disabled class="w-full py-2.5 border border-amber-500 text-amber-600 dark:text-amber-400 font-bold rounded-lg opacity-70 cursor-not-allowed">دستور خارجی بررسی‌نشده — غیرفعال</button>');
    body = body.replace(/function copyScannerCode\(text, btn\)\s*\{[\s\S]*?\n\}/, "");
    const visible = body.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " ");
    if (!visible.includes("MASTER YOUSEF WOLF")) {
      const badge = '<a data-wolf-brand href="' + REPOSITORY + '" style="position:fixed;top:12px;right:12px;z-index:2147483000;display:flex;align-items:center;gap:8px;padding:7px 11px;border:1px solid rgba(199,164,91,.55);border-radius:14px;background:rgba(8,9,12,.94);color:#f3e5c4;text-decoration:none;font:800 12px Arial,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25)"><img src="/icon.svg" alt="" style="width:28px;height:28px;border-radius:8px">MASTER YOUSEF WOLF</a>';
      body = body.replace(/<body\b([^>]*)>/i, "<body$1>" + badge);
    }
    headers.set("content-type", "text/html; charset=utf-8");
  }
  if (isYaml) headers.set("content-type", "text/plain; charset=utf-8");
  headers.set("cache-control", "no-store");
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env, ctx) {
    const response = await core.fetch(request, env, ctx);
    return transformResponse(request, response);
  }
};
