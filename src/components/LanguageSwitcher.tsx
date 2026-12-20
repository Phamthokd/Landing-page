'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations('common');

  return (
    <div
      className="lang"
      role="group"
      aria-label={t('langGroupLabel')}
      translate="no"
    >
      <Link
        href={pathname}
        locale="vi"
        hrefLang="vi"
        lang="vi"
        aria-current={locale === 'vi' ? 'true' : undefined}
        aria-label="Tiếng Việt (VN)"
      >
        VN
      </Link>
      <Link
        href={pathname}
        locale="en"
        hrefLang="en"
        lang="en"
        aria-current={locale === 'en' ? 'true' : undefined}
        aria-label="English (EN)"
      >
        EN
      </Link>
    </div>
  );
}
