'use client';

import { useTranslations } from 'next-intl';

export const THEME_STORAGE_KEY = 'nexacore-theme';

export function ThemeToggle() {
  const t = useTranslations('common');

  function toggleTheme() {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    const nextTheme = isCurrentlyDark ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.style.colorScheme = nextTheme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-btn"
      aria-label={t('themeLabel')}
      title={t('themeLabel')}
    >
      <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <span className="theme-label icon-sun">{t('switchToLight')}</span>
      <span className="theme-label icon-moon">{t('switchToDark')}</span>
    </button>
  );
}
