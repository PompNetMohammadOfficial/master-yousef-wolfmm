<!-- MASTER YOUSEF WOLF | OFFICIAL PROJECT README -->

<div align="center">

<img src="assets/master-yousef-wolf-banner.svg" alt="MASTER YOUSEF WOLF — Signature Edition" width="100%"/>

# 🐺 MASTER YOUSEF WOLF
### ULTIMATE PANEL • SIGNATURE EDITION

**A fierce identity. A focused control experience. Built for the edge.**

[![Cloudflare Workers](https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Deploy-Wrangler-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/wrangler/)

**ساخته و توسعه توسط MASTER YOUSEF**

</div>

---

## 🐺 هویت پروژه

**MASTER YOUSEF WOLF** یک پنل مبتنی بر Cloudflare Workers با هویت مستقل، رابط تاریک و جزئیات مشکی، طلایی و زرشکی است.

- نام محصول، داشبورد و پنل: **MASTER YOUSEF WOLF**
- نام سازنده و اعتباردهی داخل پنل: **MASTER YOUSEF**
- کانال رسمی: [@vpnstan1](https://t.me/vpnstan1)
- پشتیبانی رسمی: [@Kmnbvczx0090](https://t.me/Kmnbvczx0090)
- نشان اصلی: گرگ تاج‌دار
- ساخت کانفیگ جدید: انتخاب از فهرست ۱۰ نام رسمی WOLF
- طراحی: موبایل‌محور، واکنش‌گرا و مستقل از منطق احراز هویت

## ✦ ساختار پروژه

| مسیر | کاربرد |
|---|---|
| `panel-silence-worker.js` | هسته اصلی Worker |
| `branding/wolf-ui.css` | پوسته اختصاصی WOLF |
| `assets/master-yousef-wolf-logo.svg` | نشان اصلی |
| `assets/master-yousef-wolf-banner.svg` | بنر پروژه |
| `scripts/repair-worker.js` | اصلاحات محدود و کنترل‌شده روی خروجی Worker |
| `scripts/verify-wolf.js` | دروازه بررسی ایستای انتشار |\n| `modules/wolf-manage-page.js` | صفحه مدیریت کاربران در مسیر `/_my/manage` پس از ورود مدیر |\n| `modules/wolf-capability-routes.js` | APIهای افزایشی جزئیات، ویرایش و صفرکردن مصرف کاربر |
| `.github/workflows/deploy-worker.yml` | انتشار دستی Cloudflare و نصب runtime secrets |
| `wrangler.toml` | تنظیمات Worker اصلی و bindingها |
| `wolf-branded-worker.js` | لایهٔ نمایش MASTER YOUSEF WOLF برای runtime مستقل |
| `vendor/wolf-core/worker.js` | هستهٔ runtime واردشده؛ بدون تغییر در سورس اصلی |
| `wrangler.wolf-staging.toml` | تنظیمات Worker آزمایشی مستقل |
| `migrations/wolf/0001_init.sql` | ساختار D1 آزمایشی مستقل |
| `.github/workflows/deploy-wolf-staging.yml` | انتشار دستی و ایمن محیط آزمایشی از GitHub Actions |

## 👥 مدیریت کاربران WOLF\n\nپس از انتشار نسخه‌ای که این شاخه را در خود دارد و ورود مدیر، صفحه مدیریت از مسیر زیر در دسترس خواهد بود:\n\n- `https://master-yousef-wolf.g7781222.workers.dev/_my/manage`\n\nاین صفحه جست‌وجو، مشاهده جزئیات، فعال/غیرفعال‌سازی، تمدید روز، تنظیم سقف حجم و تعداد اتصال، یادداشت و صفرکردن مصرف ثبت‌شده را فراهم می‌کند. عملیات از APIهای محافظت‌شده با نشست مدیر انجام می‌شود و رکورد کاربر یا شناسه‌ها را حذف نمی‌کند. این مسیر هنوز روی Worker زنده آزمایش نشده است.\n\n## 📡 اطلاعات رسمی

- **Telegram Channel:** https://t.me/vpnstan1
- **Support:** https://t.me/Kmnbvczx0090
- **Creator:** MASTER YOUSEF

کانال و پشتیبانی دو مقصد مستقل هستند و نباید به‌جای یکدیگر نمایش داده شوند.

## 🚦 وضعیت تأیید

| مورد | وضعیت |
|---|---|
| فایل‌های برندینگ WOLF | موجود در مخزن |
| اصلاحات اعتباردهی قدیمی | در شاخه اصلاح برند آماده بررسی |
| بررسی ایستای قبلی Worker | موفق |
| انتشار Production روی Cloudflare | هنوز تأیید نشده |
| ورود مدیر و نشست پایدار | تست زنده لازم است |
| کاربران، اشتراک و QR | تست زنده لازم است |
| اتصال کلاینت V2RayNG | تست زنده لازم است |

**شفافیت:** موفقیت GitHub Actions یا Wrangler dry-run به‌تنهایی به معنی سالم بودن Worker زنده نیست.

## 🧪 بررسی محلی

پیش‌نیاز: Node.js و npm.

```bash
npm install
npm run check
```

برای اجرای محلی:

```bash
cp .dev.vars.example .dev.vars
npm run dev
```

مقادیر محرمانه را فقط در فایل محلی خارج از Git یا Secret Manager نگه دارید.

## ☁️ انتشار آزمایشی WOLF

پیش از انتشار Production، نسخهٔ آزمایشی را از GitHub اجرا کنید:

1. ابتدا PR شاخهٔ اصلاحات WOLF را بررسی و در `main` ادغام کنید.
2. در GitHub وارد **Actions → Deploy MASTER YOUSEF WOLF staging** شوید.
3. گزینهٔ تأیید را روی `yes` بگذارید و Run workflow را بزنید.
4. Workflow دیتابیس D1 مستقل را می‌سازد یا دیتابیس آزمایشی موجود را پیدا می‌کند، Migration را اعمال می‌کند و فقط Worker آزمایشی را منتشر می‌کند.
5. لینک Worker و نتیجهٔ تست هویت WOLF، صفحهٔ اصلی، manifest و آیکون در گزارش Actions نمایش داده می‌شود.

این گردش‌کار از Secret موجود `CLOUDFLARE_API_TOKEN` در GitHub Environment با نام `production` استفاده می‌کند، اما Worker اصلی، KV کاربران و Durable Object تولید را منتشر یا تغییر نمی‌دهد. برای جزئیات و سطح دسترسی توکن، [راهنمای محیط آزمایشی](docs/WOLF-STAGING-RUNTIME.md) را ببینید.

## ☁️ انتشار Production

گردش‌کار انتشار دستی است و به تأیید صریح نیاز دارد:

1. در GitHub به **Settings → Environments → production** بروید.
2. این Secretها را با مقادیر تازه و چرخانده‌شده ثبت کنید:
   - `CLOUDFLARE_API_TOKEN` با دسترسی Account Details Read، Workers Scripts Edit و KV Storage Read/Write
   - `WOLF_ADMIN_PASSWORD` برای رمز مدیر پنل؛ فقط در Workflow تنظیمات KV استفاده می‌شود.
   - `GEMINI_API_KEY` برای قابلیت‌های Gemini
   - `TG_BOT_TOKEN` برای ربات تلگرام
   - `UUID` برای هویت کاربر/اتصال
3. هیچ‌یک از کلیدها یا توکن‌های قدیمی موجود در مخزن مبدأ را دوباره استفاده نکنید؛ آن‌ها را در سرویس صادرکننده تعویض کنید.
4. Account ID و KV namespace از `wrangler.toml` خوانده می‌شوند و نیازی به Secret جداگانه ندارند.
5. از **Actions → Configure MASTER YOUSEF WOLF settings** اجرا کنید و تأیید را روی `yes` بگذارید تا تنظیمات هویت و رمز در KV ثبت و دوباره‌خوانی شوند.
6. سپس **Actions → Deploy MASTER YOUSEF WOLF Worker** را اجرا کنید و تأیید انتشار را روی `yes` بگذارید. Workflow پیش از انتشار وجود سه runtime secret را بررسی و آن‌ها را به Cloudflare Worker منتقل می‌کند.
7. نتیجه انتشار و تست زندهٔ Worker، ورود مدیر و ساخت اشتراک را جداگانه بررسی کنید.

- [GitHub Actions](../../actions/workflows/deploy-worker.yml)
- [GitHub Environments](../../settings/environments)
- [Cloudflare Workers Dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages)

## 🔐 امنیت

- رمز مدیر، UUID، توکن ربات و API Key را در کد یا فایل عمومی قرار ندهید.
- رمزها و توکن‌هایی که در مخزن عمومی یا گفتگو افشا شده‌اند باید در سرویس صادرکننده تعویض شوند؛ حذف از آخرین commit به‌تنهایی کافی نیست.
- توکن Cloudflare و توکن ربات تلگرام را پیش از انتشار بعدی revoke/rotate کنید.
- اطلاعات واقعی کاربران را در نمونه‌ها و گزارش‌های عمومی منتشر نکنید.
- KV و داده‌های کاربران را برای رفع خطای build یا deployment پاک‌سازی نکنید.

---

<div align="center">

<img src="assets/master-yousef-wolf-logo.svg" alt="MASTER YOUSEF WOLF" width="150"/>

### 🐺 MASTER YOUSEF WOLF
**ساخته و توسعه توسط MASTER YOUSEF**

*Built with focus. Styled with purpose. Operated with transparency.*

**WOLF SIGNATURE • BLACK / GOLD / CRIMSON**

</div>
