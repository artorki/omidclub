export interface NavItem {
  label: string;
  to: string;
}

export const SITE_CONFIG = {
  brandName: 'باشگاه امید',
  brandSubtitle: 'خانه هنر نوجوان فارس',
  fullTitle: 'باشگاه امید ـ خانه هنر نوجوان فارس',
  ageRangeLabel: 'نوجوانان ۱۲ تا ۱۸ سال',
  province: 'استان فارس (شیراز)',
  contact: {
    address: '[نشانی دقیق خانه هنر نوجوان فارس ـ نیازمند جایگذاری اطلاعات واقعی]',
    phone: '[شماره تماس ثابت ـ نیازمند جایگذاری]',
    hours: '[ساعات پاسخگویی و مراجعه حضوری ـ نیازمند جایگذاری]',
    email: '[ایمیل رسمی مجموعه ـ نیازمند جایگذاری]',
    channelHandle: '@OmidClub_Fa',
    isPlaceholder: true,
  },
  navigation: [
    { label: 'خانه', to: '/' },
    { label: 'درباره و رشته‌ها', to: '/about' },
    { label: 'دوره‌ها و رویدادها', to: '/programs' },
    { label: 'گالری آثار', to: '/gallery' },
    { label: 'مجله و فراخوان‌ها', to: '/journal' },
    { label: 'عضویت و تماس', to: '/membership' },
  ] as NavItem[],
} as const;
