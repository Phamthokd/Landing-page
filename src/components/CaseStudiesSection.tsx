import { useTranslations } from 'next-intl';
import type { CaseStudyItem } from '@/types/content';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

export function CaseStudiesSection() {
  const t = useTranslations('caseStudies');
  const items = t.raw('items') as CaseStudyItem[];

  return (
    <section id="case-studies" className="py-20 sm:py-28">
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

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((study, idx) => (
            <Reveal key={study.client} delay={idx * 100} className="h-full">
              <article className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/50 dark:hover:border-indigo-400/35 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-500/25 bg-cyan-50 px-3 py-1 font-mono text-[11px] font-medium text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
                      {study.industry}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {study.client}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug text-slate-900 dark:text-white">
                    {study.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {study.summary}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-white/[0.06] dark:bg-black/30"
                    >
                      <div className="font-mono text-2xl font-bold text-gradient-tech">
                        <AnimatedCounter value={metric.value} />
                      </div>
                      <div className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
