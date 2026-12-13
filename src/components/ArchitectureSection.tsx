import { BookOpenCheck, GitBranch, ServerCrash, Shield } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SITE_CONFIG } from '@/config/site';
import { Reveal } from './MotionPrimitives';

const PILLARS = [
  { key: 'security', icon: Shield },
  { key: 'reliability', icon: ServerCrash },
  { key: 'delivery', icon: GitBranch },
  { key: 'ownership', icon: BookOpenCheck },
] as const;

export function ArchitectureSection() {
  const t = useTranslations('architecture');

  return (
    <section
      id="architecture"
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ key, icon: Icon }, idx) => (
            <Reveal key={key} delay={idx * 80} className="h-full">
              <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 dark:border-white/[0.08] dark:bg-[#101017] dark:shadow-none dark:hover:border-cyan-400/30">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                  {t(`pillars.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t(`pillars.${key}.description`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tech Stack Matrix */}
        <Reveal delay={180} className="mt-14">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0d0d13] dark:shadow-none sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-300">
                {t('stackLabel')}
              </span>
              <span className="font-mono text-xs text-slate-500">
                Production-Verified Enterprise Stack
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {SITE_CONFIG.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-white dark:border-white/[0.07] dark:bg-white/[0.02] dark:hover:border-indigo-400/35 dark:hover:bg-white/[0.04]"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {tech.name}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {tech.category}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
