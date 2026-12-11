export type Lang = 'ar' | 'en';

/**
 * Every user-facing string lives here, in both languages.
 * Key naming: <screen>.<thing>.  See CONTRIBUTING.md ("Strings").
 */
const ar = {
  'app.name': 'وصل',
  'app.tagline': 'مكتب العمليات',
  'nav.orders': 'الطلبات',
  'lang.switch': 'English',
  'common.notFound': 'الصفحة غير موجودة',
  'common.back': 'رجوع',
  'orders.title': 'الطلبات',
  'orders.subtitle': 'طلبات التوصيل الواردة اليوم',
} as const;

const en: Record<keyof typeof ar, string> = {
  'app.name': 'Wasl',
  'app.tagline': 'Operations desk',
  'nav.orders': 'Orders',
  'lang.switch': 'العربية',
  'common.notFound': 'Page not found',
  'common.back': 'Back',
  'orders.title': 'Orders',
  'orders.subtitle': "Today's delivery orders",
};

export const dictionary = { ar, en };

export type TranslationKey = keyof typeof ar;
