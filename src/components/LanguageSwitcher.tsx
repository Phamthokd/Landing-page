'use client';

import { Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { AppLocale } from '@/i18n/routing';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  function handleSwitch(nextLocale: AppLocale) {
    if (nextLocale === locale) return;
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    router.replace(`${pathname}${hash}`, { locale: nextLocale });
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1 dark:border-white/10 dark:bg-white/[0.04]"
      role="group"
      aria-label={t('languageLabel')}
    >
      {!compact && (
        <Globe
          className="ml-2 mr-0.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
      )}
      {(['vi', 'en'] as const).map((item) => {
        const isActive = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => handleSwitch(item)}
            aria-pressed={isActive}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-all ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30 dark:bg-indigo-500 dark:shadow-indigo-500/40'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
