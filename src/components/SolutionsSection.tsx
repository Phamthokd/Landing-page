'use client';

import {
  ArrowUpRight,
  Bot,
  Check,
  CloudCog,
  Code2,
  DatabaseZap,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { SolutionKey } from '@/types/content';
import { Reveal } from './MotionPrimitives';
import { useSolutionSelection } from './SolutionSelectionContext';

const SOLUTION_META: {
  key: SolutionKey;
  icon: typeof Code2;
  accentClass: string;
}[] = [
  {
    key: 'custom',
    icon: Code2,
    accentClass:
      'from-indigo-500/15 to-indigo-500/5 text-indigo-600 border-indigo-500/20 dark:from-indigo-500/20 dark:to-indigo-500/5 dark:text-indigo-300 dark:border-indigo-400/25',
  },
  {
    key: 'cloud',
    icon: CloudCog,
    accentClass:
      'from-cyan-500/15 to-cyan-500/5 text-cyan-700 border-cyan-500/20 dark:from-cyan-500/20 dark:to-cyan-500/5 dark:text-cyan-300 dark:border-cyan-400/25',
  },
  {
    key: 'ai',
    icon: Bot,
    accentClass:
      'from-violet-500/15 to-violet-500/5 text-violet-700 border-violet-500/20 dark:from-violet-500/20 dark:to-violet-500/5 dark:text-violet-300 dark:border-violet-400/25',
  },
  {
    key: 'erp',
    icon: DatabaseZap,
    accentClass:
      'from-emerald-500/15 to-emerald-500/5 text-emerald-700 border-emerald-500/20 dark:from-emerald-500/20 dark:to-emerald-500/5 dark:text-emerald-300 dark:border-emerald-400/25',
  },
];

export function SolutionsSection() {
  const t = useTranslations('solutions');
  const { selectAndScrollToContact } = useSolutionSelection();

  return (
    <section id="solutions" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            {t('eyebrow')}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {t('subtitle')}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SOLUTION_META.map(({ key, icon: Icon, accentClass }, idx) => {
            const highlights = t.raw(`items.${key}.highlights`) as string[];

            return (
              <Reveal key={key} delay={idx * 90} className="h-full">
                <article className="group glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/50 dark:hover:border-indigo-400/35 sm:p-8">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-medium tracking-wider text-slate-500 dark:text-slate-400">
                        {t(`items.${key}.tag`)}
                      </span>
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 ${accentClass}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {t(`items.${key}.title`)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                      {t(`items.${key}.description`)}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
                      {highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => selectAndScrollToContact(key)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-cyan-600 dark:text-indigo-300 dark:hover:text-cyan-300"
                    >
                      {t(`items.${key}.cta`)}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
