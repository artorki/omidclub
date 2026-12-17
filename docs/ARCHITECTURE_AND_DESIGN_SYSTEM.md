# سند معماری اطلاعات، کارگردانی هنری و سیستم طراحی
## باشگاه امید ـ خانه هنر نوجوان فارس

### ۱. Art Direction و زبان بصری
- **سبک پایه**: تلفیق یکپارچه *Geometric Minimalism* (سطوح تخت، فضای منفی، هندسه زاویه‌دار)، *Contemporary Editorial Design* (چیدمان نامتقارن متعادل و ریتم مجله‌ای) و *Swiss International Typographic Style* (گرید ۱۲/۸/۴ ستونی و خطوط تفکیک ۱px).
- **قانون سطوح**: عدم استفاده از Drop Shadow، Glow، Glassmorphism و Pill Buttonهای عمومی. تفکیک محتوا از طریق تغییر سطح رنگی (`#E7ECF0`، `#F3F6F8`، `#0D1321`)، فضای منفی مضرب ۸px و تایپوگرافی انجام می‌شود.
- **گرادیان امضا**: تنها در قاب مرکزی Hero، نشان هندسی و جداکننده فوتر استفاده می‌شود.
- **حفاظت از لوگو**: تا زمان ارائه فایل شفاف رسمی (`VITE_BRAND_LOGO_URL`)، از بازسازی غیرمستند لوگو خودداری شده و قفل تایپوگرافیک + قاب هندسی برند به کار رفته است.

### ۲. معماری اطلاعات (Information Architecture)
- **مخاطبان اصلی**: نوجوانان ۱۲ تا ۱۸ سال استان فارس، والدین و مربیان هنری.
- **مسیرهای اصلی**:
  - `/` — معرفی، فهرست رشته‌ها، دوره‌های پیش‌رو، گزیده گالری، تازه‌های مجله، دعوت به عضویت
  - `/about` — رسالت مجموعه، اصول کارگاهی و جزئیات شش رشته هنری
  - `/programs` — فیلتر نوع/رشته/جستجو + دیالوگ پیش‌ثبت‌نام
  - `/gallery` — نمایشگاه آنلاین نامتقارن + دیالوگ بررسی اثر
  - `/journal` و `/journal/:slug` — آرشیو فراخوان‌ها و یادداشت‌ها + صفحه خوانش تحریریه‌ای
  - `/membership` — فرم عضویت نوجوانان، اطلاعات تماس و پرسش‌های متداول
  - `/design-system` — مستندات زنده توکن‌ها و کامپوننت‌ها

### ۳. قراردادهای API آماده اتصال به بک‌اند (`src/services/omidApi.ts`)
در حالت `VITE_DATA_MODE=api`، مسیرهای زیر فراخوانی می‌شوند:
- `GET /disciplines` → `Discipline[]`
- `GET /programs` → `ProgramItem[]`
- `GET /artworks` → `ArtworkItem[]`
- `GET /articles` → `ArticleItem[]`
- `GET /articles/:slug` → `ArticleItem`
- `GET /faqs` → `FaqItem[]`
- `POST /pre-registrations` → `SubmissionReceipt`
- `POST /memberships` → `SubmissionReceipt`
