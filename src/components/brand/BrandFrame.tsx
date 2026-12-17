/**
 * ترکیب‌بندی هندسی شاخص (Hero Visual Architecture)
 * مستخرج مستقیم از گرامر فرمی مستند دوم هویت بصری:
 * - قاب‌های ذوزنقه‌ای/زاویه‌دار هم‌پوشان با شیار خطی ظریف درونی (Inline Hairline)
 * - گرادیان امضای برند (#172497 -> #19DE47)
 * - تقابل دایره بزرگ معماری با فرم‌های زاویه‌دار
 * - خطوط نشانه‌گذاری ۴۵ درجه تحریریه‌ای (Editorial Callouts)
 */
export function BrandFrame() {
  return (
    <figure
      style={{ width: '100%', maxWidth: '460px', margin: 0 }}
      aria-label="ترکیب‌بندی هندسی الهام‌گرفته از هویت بصری باشگاه امید"
    >
      <svg
        viewBox="0 0 460 440"
        fill="none"
        role="img"
        aria-label="قاب‌های هندسی زاویه‌دار با رنگ‌های آبی عمیق هنری، سبز خلاق و نارنجی پویا"
        style={{ width: '100%', height: 'auto' }}
      >
        <defs>
          <linearGradient id="heroFrameGrad" x1="88" y1="360" x2="345" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#19DE47" />
            <stop offset="46%" stopColor="#0E6E8B" />
            <stop offset="100%" stopColor="#172497" />
          </linearGradient>
        </defs>

        {/* دایره معماری تیره (تکیه‌گاه ترکیب‌بندی نامتقارن) */}
        <circle cx="352" cy="112" r="88" fill="#0D1321" />

        {/* قوس نارنجی آتشی پویا به‌عنوان نقطه تأکید محدود */}
        <path
          d="M64 38L114 88L164 38"
          stroke="#E15224"
          strokeWidth="22"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M78 38L114 74L150 38"
          stroke="#E7ECF0"
          strokeWidth="2"
        />

        {/* دایره روشن پایینی برای عمق تخت بدون سایه */}
        <circle cx="116" cy="346" r="72" fill="#F3F6F8" />

        {/* قاب اصلی هم‌پوشان با گرادیان امضای برند */}
        <path
          d="M174 86L334 98L354 344L142 326L158 144L174 86Z"
          fill="url(#heroFrameGrad)"
        />
        {/* فضای منفی مرکزی قاب */}
        <path
          d="M210 154L296 160L308 286L196 276L210 154Z"
          fill="#E7ECF0"
        />
        {/* شیار خطی ظریف درونی (امضای هندسی لوگوتایپ و قاب‌های برند) */}
        <path
          d="M176 118L314 128L329 314L169 300L181 154"
          stroke="#E7ECF0"
          strokeWidth="2"
          fill="none"
        />

        {/* قطعه هندسی زرد لیمویی گرم روی سطح سرمه‌ای */}
        <path
          d="M342 94L394 108L382 162L330 148L342 94Z"
          fill="#CCDF49"
        />
        <path
          d="M352 106L382 114L374 148L344 140L352 106Z"
          stroke="#0D1321"
          strokeWidth="1.5"
          fill="none"
        />

        {/* خطوط نشانه‌گذاری ۴۵ درجه تحریریه‌ای (Editorial Callouts) */}
        <g stroke="#0D1321" strokeWidth="1.4">
          <polyline points="292,118 320,86 410,86" fill="none" />
          <circle cx="292" cy="118" r="4" fill="#0D1321" />

          <polyline points="172,312 138,348 48,348" fill="none" />
          <circle cx="172" cy="312" r="4" fill="#0D1321" />
        </g>

        <text
          x="410"
          y="76"
          textAnchor="end"
          fill="#E7ECF0"
          fontFamily="Vazirmatn, sans-serif"
          fontSize="12"
          fontWeight="700"
        >
          عمق و اندیشه
        </text>
        <text
          x="48"
          y="338"
          textAnchor="start"
          fill="#0D1321"
          fontFamily="Vazirmatn, sans-serif"
          fontSize="12"
          fontWeight="700"
        >
          رشد و پویایی
        </text>
      </svg>
    </figure>
  );
}
