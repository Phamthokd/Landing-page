import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Reveal } from './MotionPrimitives';

const PLANS = [
  { key: 'mvp', highlighted: false },
  { key: 'squad', highlighted: true },
  { key: 'enterprise', highlighted: false },
] as const;

export function EngagementSection() {
  const t = useTranslations('engagement');

  return (
    <section
      id="engagement"
      className="border-y border-slate-200/80 bg-white/60 py-20 dark:border-white/[0.06] dark:bg-white/[0.015] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
            {t('eyebrow')}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {t('subtitle')}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map(({ key, highlighted }, idx) => {
            const features = t.raw(`plans.${key}.features`) as string[];

            return (
              <Reveal key={key} delay={idx * 100} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    highlighted
                      ? 'border border-indigo-400/60 bg-gradient-to-b from-indigo-50/90 via-white to-cyan-50/40 shadow-xl shadow-indigo-500/10 dark:border-indigo-400/50 dark:from-indigo-500/15 dark:via-[#13131c] dark:to-[#0c0c12] dark:shadow-2xl dark:shadow-indigo-500/10'
                      : 'glass-panel hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  {highlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 px-3.5 py-1 text-xs font-semibold text-white shadow-lg dark:from-indigo-500 dark:to-cyan-500">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('popularBadge')}
                      </span>
                    </div>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {t(`plans.${key}.name`)}
                    </h3>
                    <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {t(`plans.${key}.tagline`)}
                    </p>

                    <div className="mt-6 border-y border-slate-200/80 py-5 dark:border-white/[0.08]">
                      <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                        {t(`plans.${key}.price`)}
                      </div>
                      <div className="mt-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                        {t(`plans.${key}.unit`)}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className={`group relative mt-8 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      highlighted
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-500 dark:bg-indigo-500 dark:shadow-indigo-500/30 dark:hover:bg-indigo-400'
                        : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:bg-white/[0.09]'
                    }`}
                  >
                    {highlighted && (
                      <span
                        className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity group-hover:animate-beam-sweep group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{t(`plans.${key}.cta`)}</span>
                    <ArrowRight
                      className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
