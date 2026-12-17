import { appEnv } from '../../config/env';
import { SITE_CONFIG } from '../../config/site';

interface BrandWordmarkProps {
  /** در پس‌زمینه‌های تیره (مثل فوتر) از نسخه روشن استفاده می‌شود */
  inverted?: boolean;
}

/**
 * قفل برند «باشگاه امید ـ خانه هنر نوجوان فارس»
 * مطابق استاندارد هویت بصری: از بازسازی غیرمستند یا تغییر تناسبات لوگوی رسمی خودداری شده است.
 * اگر فایل شفاف رسمی در VITE_BRAND_LOGO_URL تنظیم شود، بدون کشیدگی نمایش داده می‌شود؛
 * در غیر این صورت، نشان هندسی قاب زاویه‌دار برند به همراه تایپوگرافی رسمی نام مجموعه نمایش داده می‌شود.
 */
export function BrandWordmark({ inverted = false }: BrandWordmarkProps) {
  if (appEnv.brandLogoUrl) {
    return (
      <span className="brand-wordmark">
        <img
          src={appEnv.brandLogoUrl}
          alt={SITE_CONFIG.fullTitle}
          style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
        />
      </span>
    );
  }

  return (
    <span className="brand-wordmark">
      <svg
        className="brand-wordmark__mark"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={inverted ? 'omidMarkGradInv' : 'omidMarkGrad'}
            x1="4"
            y1="36"
            x2="36"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#172497" />
            <stop offset="52%" stopColor="#0E6E8B" />
            <stop offset="100%" stopColor="#19DE47" />
          </linearGradient>
        </defs>
        {/* قاب زاویه‌دار هم‌پوشان مستخرج از صفحه پالت هویت بصری */}
        <path
          d="M11 33L15 7L35 10L31 35L11 33Z"
          fill={`url(#${inverted ? 'omidMarkGradInv' : 'omidMarkGrad'})`}
        />
        <path
          d="M16 29L19 12L30 14L27 30L16 29Z"
          stroke={inverted ? '#0D1321' : '#E7ECF0'}
          strokeWidth="1.75"
          fill="none"
        />
        <path
          d="M6 31L9 13L13 13.7"
          stroke={inverted ? '#CCDF49' : '#0D1321'}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <span className="brand-wordmark__text">
        <span className="brand-wordmark__title">{SITE_CONFIG.brandName}</span>
        <span className="brand-wordmark__subtitle">{SITE_CONFIG.brandSubtitle}</span>
      </span>
    </span>
  );
}
