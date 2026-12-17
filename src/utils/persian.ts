import type { ArticleCategory, DisciplineId, ProgramStatus, ProgramType } from '../types/domain';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function normalizeDigitsToLatin(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export const DISCIPLINE_LABELS: Record<DisciplineId, string> = {
  'visual-arts': 'هنرهای تجسمی و نقاشی',
  'cinema-photo': 'فیلم‌سازی و عکاسی',
  theater: 'تئاتر و هنرهای نمایشی',
  music: 'موسیقی و صدا',
  literature: 'ادبیات و داستان‌نویسی',
  'graphic-design': 'گرافیک و تصویرسازی',
};

export const PROGRAM_TYPE_LABELS: Record<ProgramType, string> = {
  course: 'دوره آموزشی',
  workshop: 'کارگاه عملی',
  event: 'رویداد فرهنگی',
  call: 'فراخوان هنری',
};

export const PROGRAM_STATUS_LABELS: Record<ProgramStatus, string> = {
  open: 'در حال پیش‌ثبت‌نام',
  upcoming: 'شروع به‌زودی',
  full: 'تکمیل ظرفیت',
};

export const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, string> = {
  call: 'فراخوان',
  news: 'خبر',
  essay: 'یادداشت هنری',
  report: 'گزارش کارگاه',
};
