'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';

export const THEME_STORAGE_KEY = 'nexacore-theme';

function applyTheme(theme: 'light' | 'dark') {
  const root = document.documentElement;
  const isDark = theme === 'dark';
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors in private browsing contexts
  }
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('nav');

  function toggleTheme() {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    applyTheme(isCurrentlyDark ? 'light' : 'dark');
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t('themeLabel')}
        title={t('themeLabel')}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition-colors hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10"
      >
        <Sun className="hidden h-4 w-4 text-amber-300 dark:block" aria-hidden="true" />
        <Moon className="block h-4 w-4 text-indigo-600 dark:hidden" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1 dark:border-white/10 dark:bg-white/[0.04]"
      role="group"
      aria-label={t('themeLabel')}
    >
      <button
        type="button"
        onClick={() => applyTheme('light')}
        aria-label={t('switchToLight')}
        title={t('switchToLight')}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-amber-500 shadow-xs transition-all dark:bg-transparent dark:text-slate-400 dark:shadow-none dark:hover:text-slate-100"
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => applyTheme('dark')}
        aria-label={t('switchToDark')}
        title={t('switchToDark')}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-all hover:text-slate-900 dark:bg-indigo-500 dark:text-white dark:shadow-sm dark:shadow-indigo-500/40"
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
