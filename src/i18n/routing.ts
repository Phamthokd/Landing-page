import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  pathnames: {
    '/': '/',
    '/engine-luat-la-gi': {
      vi: '/engine-luat-la-gi',
      en: '/what-is-a-rule-engine',
    },
    '/giai-phap/xep-lich-cang-bien-san-bay': {
      vi: '/giai-phap/xep-lich-cang-bien-san-bay',
      en: '/solutions/port-airport-scheduling',
    },
    '/giai-phap/kiem-tra-dang-ky-hoc-phan': {
      vi: '/giai-phap/kiem-tra-dang-ky-hoc-phan',
      en: '/solutions/course-enrolment-rules',
    },
    '/giai-phap/phan-lat-cat-mang-6g': {
      vi: '/giai-phap/phan-lat-cat-mang-6g',
      en: '/solutions/6g-network-slicing',
    },
    '/giai-phap/api-gateway-hop-nhat': {
      vi: '/giai-phap/api-gateway-hop-nhat',
      en: '/solutions/unified-api-gateway',
    },
    '/giai-phap/dieu-khien-phan-tan-nha-may-hoa-chat': {
      vi: '/giai-phap/dieu-khien-phan-tan-nha-may-hoa-chat',
      en: '/solutions/distributed-plant-control',
    },
    '/giai-phap/tim-vat-lieu-theo-tinh-chat': {
      vi: '/giai-phap/tim-vat-lieu-theo-tinh-chat',
      en: '/solutions/materials-inverse-design',
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
