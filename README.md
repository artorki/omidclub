# وب‌سایت «باشگاه امید ـ خانه هنر نوجوان فارس» (نسخه GitHub Pages + Google Apps Script)

این نسخه دقیقاً همان سیستم طراحی و رابط کاربری اختصاصی باشگاه امید است که برای استقرار **رایگان، سریع و بدون نیاز به سرور** روی **GitHub Pages** با بک‌اند **Google Apps Script + Google Sheets** بهینه‌سازی شده است.

## تفاوت‌های فنی این نسخه
- **مسیریابی `HashRouter`** در `src/App.tsx` + مسیر پایه نسبی `base: './'` در `vite.config.ts` برای عملکرد بدون خطای ۴۰۴ روی زیرمسیر ریپازیتوری GitHub Pages و دامنه اختصاصی.
- **ورک‌فلو خودکار انتشار**: `.github/workflows/deploy-gh-pages.yml` که با هر push روی شاخه `main` تست، بیلد و دیپلوی خودکار انجام می‌دهد.
- **بک‌اند آماده Google Apps Script**: فایل `gas-backend/Code.gs` شامل:
  - تابع `setupOmidSheets()` برای ساخت یک‌کلیکی ۷ برگه در Google Sheets
  - خواندن داده‌های دوره‌ها، رشته‌ها، گالری، مجله و FAQ با کش ۵ دقیقه‌ای (`CacheService`)
  - ثبت امن فرم‌های پیش‌ثبت‌نام و عضویت بدون خطای CORS Preflight (`text/plain;charset=utf-8` + `LockService` + Rate Limit)

## راهنمای کامل استقرار در ۵ دقیقه
دستورالعمل گام‌به‌گام را در `docs/GITHUB_PAGES_AND_GAS_SETUP.md` مطالعه کنید.

## اجرای محلی
```bash
npm install
npm run dev
npm run typecheck && npm test && npm run build
```
