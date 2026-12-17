/**
 * ============================================================================
 * باشگاه امید ـ خانه هنر نوجوان فارس
 * Google Apps Script Backend API (متصل به Google Sheets)
 * ============================================================================
 *
 * راهنمای سریع راه‌اندازی:
 * 1. یک Google Sheet جدید بسازید.
 * 2. از منوی Extensions > Apps Script این فایل را جایگذاری و ذخیره کنید.
 * 3. تابع setupOmidSheets() را یک‌بار اجرا کنید تا تمام برگه‌ها و ستون‌ها خودکار ساخته شوند.
 * 4. از منوی Deploy > New deployment > نوع Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. آدرس Web App (با پسوند /exec) را در متغیر VITE_GAS_WEBAPP_URL قرار دهید
 *    و VITE_DATA_MODE را برابر gas بگذارید.
 */

const CACHE_TTL_SECONDS = 300; // ۵ دقیقه کش برای سرعت بالا و کاهش مصرف سهمیه

const SHEET_NAMES = {
  DISCIPLINES: 'Disciplines',
  PROGRAMS: 'Programs',
  ARTWORKS: 'Artworks',
  ARTICLES: 'Articles',
  FAQS: 'FAQs',
  PRE_REGISTRATIONS: 'PreRegistrations',
  MEMBERSHIPS: 'Memberships',
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🎨 باشگاه امید')
    .addItem('ساخت / بررسی ساختار برگه‌های سایت', 'setupOmidSheets')
    .addItem('پاک کردن کش API سایت', 'clearApiCache')
    .addToUi();
}

function clearApiCache() {
  const cache = CacheService.getScriptCache();
  cache.removeAll([
    'omid_disciplines',
    'omid_programs',
    'omid_artworks',
    'omid_articles',
    'omid_faqs',
  ]);
  try {
    SpreadsheetApp.getActiveSpreadsheet().toast('کش داده‌های وب‌سایت پاک شد.', 'باشگاه امید', 4);
  } catch (e) {
    // اجرا خارج از محیط UI
  }
}

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function okResponse(data) {
  return jsonOutput({ ok: true, data: data });
}

function errorResponse(message) {
  return jsonOutput({ ok: false, error: message });
}

function normalizeDigits(value) {
  return String(value || '')
    .replace(/[۰-۹]/g, function (d) {
      return String(d.charCodeAt(0) - 0x06f0);
    })
    .replace(/[٠-٩]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    })
    .replace(/[\s-]/g, '');
}

function isValidIranMobile(value) {
  return /^09\d{9}$/.test(normalizeDigits(value));
}

function readSheetObjects(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  const headers = values[0].map(function (h) {
    return String(h).trim();
  });

  const rows = [];
  for (let i = 1; i < values.length; i += 1) {
    const row = values[i];
    const hasContent = row.some(function (cell) {
      return String(cell).trim() !== '';
    });
    if (!hasContent) continue;

    const obj = {};
    headers.forEach(function (header, colIdx) {
      obj[header] = row[colIdx];
    });
    rows.push(obj);
  }
  return rows;
}

function splitPipeList(value) {
  return String(value || '')
    .split('|')
    .map(function (item) {
      return item.trim();
    })
    .filter(Boolean);
}

function getCachedOrLoad(cacheKey, loaderFn) {
  const cache = CacheService.getScriptCache();
  const cached = cache.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  const fresh = loaderFn();
  try {
    cache.put(cacheKey, JSON.stringify(fresh), CACHE_TTL_SECONDS);
  } catch (e) {
    // اگر حجم داده از ۱۰۰ کیلوبایت بیشتر شود، بدون کش برگردانده می‌شود
  }
  return fresh;
}

function loadDisciplines() {
  return getCachedOrLoad('omid_disciplines', function () {
    return readSheetObjects(SHEET_NAMES.DISCIPLINES).map(function (r) {
      return {
        id: String(r.id),
        code: String(r.code),
        title: String(r.title),
        shortDesc: String(r.shortDesc),
        focusAreas: splitPipeList(r.focusAreas),
        formatNote: String(r.formatNote),
        accentColor: String(r.accentColor || 'blue'),
        isSample: String(r.isSample).toLowerCase() === 'true',
      };
    });
  });
}

function loadPrograms() {
  return getCachedOrLoad('omid_programs', function () {
    return readSheetObjects(SHEET_NAMES.PROGRAMS).map(function (r) {
      const cap = r.capacityRemaining === '' ? undefined : Number(r.capacityRemaining);
      return {
        id: String(r.id),
        title: String(r.title),
        disciplineId: String(r.disciplineId),
        type: String(r.type),
        status: String(r.status),
        ageRange: String(r.ageRange),
        scheduleLabel: String(r.scheduleLabel),
        sessionsCount: String(r.sessionsCount),
        locationLabel: String(r.locationLabel),
        summary: String(r.summary),
        outcomes: splitPipeList(r.outcomes),
        capacityRemaining: Number.isFinite(cap) ? cap : undefined,
        isSample: String(r.isSample).toLowerCase() === 'true',
      };
    });
  });
}

function loadArtworks() {
  return getCachedOrLoad('omid_artworks', function () {
    return readSheetObjects(SHEET_NAMES.ARTWORKS).map(function (r) {
      const variant = Number(r.plateVariant);
      return {
        id: String(r.id),
        title: String(r.title),
        artistDisplay: String(r.artistDisplay),
        ageLabel: String(r.ageLabel),
        disciplineId: String(r.disciplineId),
        medium: String(r.medium),
        yearLabel: String(r.yearLabel),
        statement: String(r.statement),
        plateVariant: variant >= 1 && variant <= 6 ? variant : 1,
        featured: String(r.featured).toLowerCase() === 'true',
        isSample: String(r.isSample).toLowerCase() === 'true',
      };
    });
  });
}

function loadArticles() {
  return getCachedOrLoad('omid_articles', function () {
    return readSheetObjects(SHEET_NAMES.ARTICLES).map(function (r) {
      return {
        slug: String(r.slug),
        title: String(r.title),
        category: String(r.category),
        publishedLabel: String(r.publishedLabel),
        readingTimeLabel: String(r.readingTimeLabel),
        authorLabel: String(r.authorLabel),
        excerpt: String(r.excerpt),
        bodyParagraphs: splitPipeList(r.bodyParagraphs),
        pullQuote: r.pullQuote ? String(r.pullQuote) : undefined,
        isSample: String(r.isSample).toLowerCase() === 'true',
      };
    });
  });
}

function loadFaqs() {
  return getCachedOrLoad('omid_faqs', function () {
    return readSheetObjects(SHEET_NAMES.FAQS).map(function (r) {
      return {
        id: String(r.id),
        question: String(r.question),
        answer: String(r.answer),
        isSample: String(r.isSample).toLowerCase() === 'true',
      };
    });
  });
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : 'health';

    if (action === 'health') {
      return okResponse({
        service: 'omid-club-fars-gas-api',
        status: 'ready',
        timestamp: new Date().toISOString(),
      });
    }
    if (action === 'disciplines') return okResponse(loadDisciplines());
    if (action === 'programs') return okResponse(loadPrograms());
    if (action === 'artworks') return okResponse(loadArtworks());
    if (action === 'articles') return okResponse(loadArticles());
    if (action === 'article') {
      const slug = e && e.parameter && e.parameter.slug ? String(e.parameter.slug) : '';
      const found = loadArticles().find(function (item) {
        return item.slug === slug;
      });
      return okResponse(found || null);
    }
    if (action === 'faqs') return okResponse(loadFaqs());
    if (action === 'all') {
      return okResponse({
        disciplines: loadDisciplines(),
        programs: loadPrograms(),
        artworks: loadArtworks(),
        articles: loadArticles(),
        faqs: loadFaqs(),
      });
    }

    return errorResponse('مسیر درخواستی نامعتبر است.');
  } catch (err) {
    return errorResponse('خطای داخلی در خواندن داده‌ها از Google Sheets.');
  }
}

function generateTrackingCode(prefix) {
  const num = Math.floor(100000 + Math.random() * 900000);
  return prefix + '-' + num;
}

function checkRateLimit(phoneNormalized) {
  const cache = CacheService.getScriptCache();
  const key = 'rl_' + phoneNormalized;
  const count = Number(cache.get(key) || '0');
  if (count >= 5) {
    return false;
  }
  cache.put(key, String(count + 1), 600); // حداکثر ۵ ثبت در ۱۰ دقیقه به ازای هر شماره
  return true;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return errorResponse('بدنه درخواست خالی است.');
    }

    const body = JSON.parse(e.postData.contents);
    const action = String(body.action || '');
    const payload = body.payload || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const nowIso = new Date().toISOString();

    if (action === 'pre_registration') {
      const fullName = String(payload.fullName || '').trim();
      const age = Number(payload.age);
      const phone = normalizeDigits(payload.phone);
      const guardianPhone = normalizeDigits(payload.guardianPhone);
      const city = String(payload.city || '').trim();

      if (fullName.length < 3) return errorResponse('نام و نام خانوادگی معتبر نیست.');
      if (!Number.isFinite(age) || age < 10 || age > 20) return errorResponse('سن خارج از بازه مجاز است.');
      if (!isValidIranMobile(phone) || !isValidIranMobile(guardianPhone)) {
        return errorResponse('شماره موبایل واردشده معتبر نیست.');
      }
      if (!checkRateLimit(phone)) {
        return errorResponse('تعداد درخواست‌های اخیر شما زیاد است. لطفاً ۱۰ دقیقه بعد تلاش کنید.');
      }

      const sheet = ss.getSheetByName(SHEET_NAMES.PRE_REGISTRATIONS);
      if (!sheet) return errorResponse('برگه PreRegistrations یافت نشد. ابتدا setupOmidSheets را اجرا کنید.');

      const trackingCode = generateTrackingCode('OMD-PRG');
      sheet.appendRow([
        nowIso,
        trackingCode,
        String(payload.programId || ''),
        String(payload.programTitle || ''),
        fullName,
        age,
        phone,
        guardianPhone,
        city,
        String(payload.note || '').trim(),
        'جدید',
      ]);

      return okResponse({
        trackingCode: trackingCode,
        submittedAtIso: nowIso,
        mode: 'api',
        message: 'درخواست پیش‌ثبت‌نام شما با موفقیت در سامانه باشگاه امید ثبت شد.',
      });
    }

    if (action === 'membership') {
      const fullName = String(payload.fullName || '').trim();
      const age = Number(payload.age);
      const phone = normalizeDigits(payload.phone);
      const guardianPhone = normalizeDigits(payload.guardianPhone);
      const city = String(payload.city || '').trim();
      const disciplines = Array.isArray(payload.disciplines) ? payload.disciplines : [];
      const motivation = String(payload.motivation || '').trim();

      if (fullName.length < 3) return errorResponse('نام و نام خانوادگی معتبر نیست.');
      if (!Number.isFinite(age) || age < 10 || age > 20) return errorResponse('سن خارج از بازه مجاز است.');
      if (!isValidIranMobile(phone) || !isValidIranMobile(guardianPhone)) {
        return errorResponse('شماره موبایل واردشده معتبر نیست.');
      }
      if (disciplines.length === 0) return errorResponse('حداقل یک رشته هنری انتخاب کنید.');
      if (motivation.length < 15) return errorResponse('متن انگیزه و علاقه هنری کوتاه است.');
      if (!checkRateLimit(phone)) {
        return errorResponse('تعداد درخواست‌های اخیر شما زیاد است. لطفاً ۱۰ دقیقه بعد تلاش کنید.');
      }

      const sheet = ss.getSheetByName(SHEET_NAMES.MEMBERSHIPS);
      if (!sheet) return errorResponse('برگه Memberships یافت نشد. ابتدا setupOmidSheets را اجرا کنید.');

      const trackingCode = generateTrackingCode('OMD-MEM');
      sheet.appendRow([
        nowIso,
        trackingCode,
        fullName,
        age,
        phone,
        guardianPhone,
        city,
        disciplines.join(' | '),
        String(payload.experienceLevel || 'beginner'),
        motivation,
        'در انتظار بررسی',
      ]);

      return okResponse({
        trackingCode: trackingCode,
        submittedAtIso: nowIso,
        mode: 'api',
        message: 'فرم عضویت شما با موفقیت ثبت شد. کارشناسان آموزش پس از بررسی با شما تماس می‌گیرند.',
      });
    }

    return errorResponse('عملیات درخواستی پشتیبانی نمی‌شود.');
  } catch (err) {
    return errorResponse('خطا در پردازش و ثبت درخواست.');
  } finally {
    lock.releaseLock();
  }
}

/**
 * اجرای یک‌باره برای ایجاد خودکار تمام برگه‌ها، سرستون‌ها و داده‌های نمونه اولیه در Google Sheets
 */
function setupOmidSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const definitions = [
    {
      name: SHEET_NAMES.DISCIPLINES,
      headers: ['id', 'code', 'title', 'shortDesc', 'focusAreas', 'formatNote', 'accentColor', 'isSample'],
      sampleRows: [
        ['visual-arts', '۰۱', 'هنرهای تجسمی و نقاشی', 'طراحی پایه، ترکیب‌بندی معاصر و چاپ دستی برای کشف بیان شخصی.', 'طراحی مشاهده‌ای | رنگ‌شناسی کاربردی | چاپ لینو', 'کارگاه‌های ترمیک و نشست نقد اثر', 'blue', 'true'],
        ['cinema-photo', '۰۲', 'فیلم‌سازی و عکاسی', 'روایت تصویری کوتاه، عکاسی مستند شهری و تدوین خلاقانه نوجوانان.', 'عکاسی مستند | فیلم‌نامه کوتاه | تدوین پایه', 'تولید فیلم کوتاه و اکران گروهی', 'green', 'true'],
        ['theater', '۰۳', 'تئاتر و هنرهای نمایشی', 'بداهه‌پردازی، بیان و بدن و نمایشنامه‌خوانی گروهی.', 'بازیگری و بداهه | نمایشنامه‌خوانی | طراحی صحنه', 'تمرین گروهی و اتودهای فصلی', 'orange', 'true'],
        ['graphic-design', '۰۴', 'گرافیک و تصویرسازی', 'طراحی پوستر فرهنگی، تصویرسازی و تایپوگرافی فارسی.', 'پوستر و صفحه‌آرایی | تصویرسازی | تایپوگرافی', 'پروژه‌محور با خروجی نمایشگاهی', 'blue', 'true'],
        ['literature', '۰۵', 'ادبیات و داستان‌نویسی', 'کارگاه داستان کوتاه، روایت‌نویسی معاصر و نشریه نوجوان.', 'داستان کوتاه | نقد و خوانش | نشریه‌نگاری', 'جلسات هفتگی خوانش و نقد', 'green', 'true'],
        ['music', '۰۶', 'موسیقی و صدا', 'ریتم‌شناسی پایه، آشنایی با سازها و همنوازی گروهی.', 'ریتم و شنوایی | همنوازی | طراحی صدا', 'گروه‌های کوچک همنوازی', 'orange', 'true'],
      ],
    },
    {
      name: SHEET_NAMES.PROGRAMS,
      headers: ['id', 'title', 'disciplineId', 'type', 'status', 'ageRange', 'scheduleLabel', 'sessionsCount', 'locationLabel', 'summary', 'outcomes', 'capacityRemaining', 'isSample'],
      sampleRows: [
        ['prg-poster-01', 'کارگاه طراحی پوستر فرهنگی و تایپوگرافی فارسی', 'graphic-design', 'workshop', 'open', '۱۴ تا ۱۸ سال', 'پنج‌شنبه‌ها ـ ساعت ۱۶ تا ۱۸:۳۰', '۸ جلسه عملی', 'کارگاه شماره ۲ ـ شیراز', 'تجربه طراحی پوستر از ایده اولیه تا ترکیب‌بندی نهایی.', 'تحلیل پوستر | شبکه ماژولار | تولید ۲ پوستر', 6, 'true'],
        ['prg-cinema-02', 'دوره ساخت فیلم کوتاه یک‌دقیقه‌ای با موبایل', 'cinema-photo', 'course', 'open', '۱۲ تا ۱۷ سال', 'سه‌شنبه‌ها ـ ساعت ۱۷ تا ۱۹', '۱۰ جلسه + اکران', 'استودیو تصویر ـ شیراز', 'آموزش قاب‌بندی، روایت دیداری و تدوین فیلم کوتاه.', 'نگارش طرح | تمرین دکوپاژ | اکران و نقد', 4, 'true'],
      ],
    },
    {
      name: SHEET_NAMES.ARTWORKS,
      headers: ['id', 'title', 'artistDisplay', 'ageLabel', 'disciplineId', 'medium', 'yearLabel', 'statement', 'plateVariant', 'featured', 'isSample'],
      sampleRows: [
        ['art-01', 'هندسه نور در کوچه قدیمی (نمونه)', 'هنرجوی نمونه ـ گروه تجسمی', '۱۶ ساله', 'visual-arts', 'چاپ لینو و اکریلیک', '۱۴۰۵', 'اثر نمونه جهت تست اتصال گالری آنلاین به Google Sheets.', 1, 'true', 'true'],
        ['art-02', 'ریتم پلکانی شهر (نمونه)', 'هنرجوی نمونه ـ کارگاه گرافیک', '۱۷ ساله', 'graphic-design', 'پوستر تایپوگرافی', '۱۴۰۵', 'تمرین ترکیب‌بندی نامتقارن با استفاده از کنتراست مقیاس.', 2, 'true', 'true'],
      ],
    },
    {
      name: SHEET_NAMES.ARTICLES,
      headers: ['slug', 'title', 'category', 'publishedLabel', 'readingTimeLabel', 'authorLabel', 'excerpt', 'bodyParagraphs', 'pullQuote', 'isSample'],
      sampleRows: [
        ['winter-exhibition-call-sample', 'فراخوان نمایشگاه فصلی آثار نوجوانان استان فارس (نمونه)', 'call', '۱۵ آذر ۱۴۰۵', '۳ دقیقه مطالعه', 'تحریریه باشگاه امید', 'شرایط ارسال آثار در رشته‌های تجسمی، عکاسی، پوستر و داستان کوتاه.', 'پاراگراف اول نمونه درباره فراخوان نمایشگاه فصلی نوجوانان فارس. | پاراگراف دوم درباره روند داوری و نشست‌های نقد اثر.', 'نمایشگاه فصلی، فرصتی برای دیده‌شدن فرایند تجربه و جسارت هنری نوجوانان است.', 'true'],
      ],
    },
    {
      name: SHEET_NAMES.FAQS,
      headers: ['id', 'question', 'answer', 'isSample'],
      sampleRows: [
        ['faq-1', 'چه رده سنی می‌تواند عضو باشگاه امید شود؟', 'برنامه‌ها و کارگاه‌های باشگاه امید برای نوجوانان ۱۲ تا ۱۸ سال استان فارس طراحی شده است.', 'true'],
        ['faq-2', 'آیا نیاز به تجربه قبلی است؟', 'خیر، دوره‌های پایه ویژه علاقه‌مندان تازه‌کار در تمام رشته‌ها برگزار می‌شود.', 'true'],
      ],
    },
    {
      name: SHEET_NAMES.PRE_REGISTRATIONS,
      headers: ['submittedAtIso', 'trackingCode', 'programId', 'programTitle', 'fullName', 'age', 'phone', 'guardianPhone', 'city', 'note', 'status'],
      sampleRows: [],
    },
    {
      name: SHEET_NAMES.MEMBERSHIPS,
      headers: ['submittedAtIso', 'trackingCode', 'fullName', 'age', 'phone', 'guardianPhone', 'city', 'disciplines', 'experienceLevel', 'motivation', 'status'],
      sampleRows: [],
    },
  ];

  definitions.forEach(function (def) {
    let sheet = ss.getSheetByName(def.name);
    if (!sheet) {
      sheet = ss.insertSheet(def.name);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(def.headers);
      const headerRange = sheet.getRange(1, 1, 1, def.headers.length);
      headerRange.setBackground('#0D1321').setFontColor('#F3F6F8').setFontWeight('bold');
      sheet.setFrozenRows(1);

      if (def.sampleRows.length > 0) {
        sheet.getRange(2, 1, def.sampleRows.length, def.headers.length).setValues(def.sampleRows);
      }
    }
  });

  clearApiCache();
}
