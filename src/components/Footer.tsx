import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const t = useTranslations('footer');
  const brand = useTranslations('brand');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-slate-100/80 py-14 dark:border-white/[0.08] dark:bg-[#07070a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 font-mono text-sm font-bold text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                N
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {brand('name')}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t('description')}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {t('columns.solutions')}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href="#solutions"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.custom')}
                  </a>
                </li>
                <li>
                  <a
                    href="#solutions"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.cloud')}
                  </a>
                </li>
                <li>
                  <a
                    href="#solutions"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.ai')}
                  </a>
                </li>
                <li>
                  <a
                    href="#solutions"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.erp')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {t('columns.company')}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href="#architecture"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.architecture')}
                  </a>
                </li>
                <li>
                  <a
                    href="#case-studies"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.caseStudies')}
                  </a>
                </li>
                <li>
                  <a
                    href="#engagement"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.engagement')}
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-slate-950 dark:hover:text-white"
                  >
                    {t('links.faq')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {t('columns.contact')}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>{brand('email')}</li>
                <li>{brand('phone')}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-slate-500 dark:border-white/[0.08] sm:flex-row sm:items-center">
          <p>{brand('copyright', { year: currentYear })}</p>
          <div className="flex flex-wrap gap-6">
            <a
              href="#contact"
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              {t('legal.privacy')}
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              {t('legal.terms')}
            </a>
            <a
              href="#architecture"
              className="hover:text-slate-900 dark:hover:text-slate-300"
            >
              {t('legal.security')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
