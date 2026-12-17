# راهنمای گام‌به‌گام استقرار روی GitHub Pages و اتصال به Google Apps Script

## بخش اول: راه‌اندازی بک‌اند در Google Sheets & Apps Script
1. وارد Google Drive شوید و یک **Google Sheet** جدید با نام `OmidClub_Database` بسازید.
2. از منوی بالا مسیر **Extensions → Apps Script** را باز کنید.
3. تمام محتوای فایل `gas-backend/Code.gs` را کپی و در ادیتور Apps Script جایگذاری کنید و ذخیره نمایید.
4. از منوی انتخاب تابع در بالای ادیتور، `setupOmidSheets` را انتخاب کرده و **Run** بزنید (در اولین اجرا دسترسی به Google Sheets را تأیید کنید). تمام ۷ برگه با سرستون‌ها و داده‌های نمونه اولیه ساخته می‌شوند.
5. روی دکمه **Deploy → New deployment** کلیک کنید:
   - نوع: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. پس از Deploy، آدرس **Web app URL** (شبیه `https://script.google.com/macros/s/AKfycb.../exec`) را کپی کنید.
7. برای تست سریع، آخر آدرس را `?action=health` بگذارید و در مرورگر باز کنید؛ باید خروجی JSON با `"ok": true` ببینید.

## بخش دوم: انتشار رایگان روی GitHub Pages
1. پروژه را در یک ریپازیتوری جدید GitHub پوش کنید (شاخه `main`).
2. در تنظیمات ریپازیتوری GitHub به مسیر **Settings → Pages** بروید و زیر بخش **Build and deployment** گزینه **Source** را روی **GitHub Actions** قرار دهید.
3. برای اتصال سایت به Google Sheets، به مسیر **Settings → Secrets and variables → Actions → Variables** بروید و این دو متغیر را اضافه کنید:
   - `VITE_DATA_MODE` = `gas`
   - `VITE_GAS_WEBAPP_URL` = *(آدرس Web app کپی‌شده از بخش اول)*
   - *(اختیاری)* `VITE_BRAND_LOGO_URL` = `./brand/omid-logo.svg`
4. به تب **Actions** بروید و ورک‌فلو `Deploy Omid Club to GitHub Pages` را اجرا کنید (یا یک کامیت روی `main` بزنید). پس از حدود ۱ دقیقه سایت شما آنلاین است.

## مدیریت محتوای روزمره
- هر زمان دوره، اثر گالری یا مقاله جدیدی در Google Sheets اضافه یا ویرایش کردید، از منوی **`🎨 باشگاه امید → پاک کردن کش API سایت`** در بالای Google Sheets استفاده کنید تا تغییرات بلافاصله (بدون صبر ۵ دقیقه‌ای کش) در سایت نمایش داده شوند.
- تمام درخواست‌های پیش‌ثبت‌نام در برگه `PreRegistrations` و درخواست‌های عضویت در برگه `Memberships` همراه با کد پیگیری و زمان ثبت ذخیره می‌شوند.
