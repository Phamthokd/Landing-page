import { useTranslations } from 'next-intl';

export function TrustedBySection() {
  const t = useTranslations('trustedBy');
  const logos = t.raw('logos') as string[];

  return (
    <section className="overflow-hidden border-b border-slate-200/80 bg-white/70 py-10 dark:border-white/[0.06] dark:bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-xs font-medium tracking-[0.2em] text-slate-500 dark:text-slate-400">
          {t('eyebrow')}
        </p>

        {/* Seamless Automated Marquee Track */}
        <div
          className="group relative mt-7 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div className="animate-marquee gap-4">
            {[...logos, ...logos].map((company, idx) => (
              <div
                key={`${company}-${idx}`}
                aria-hidden={idx >= logos.length}
                className="flex min-w-[190px] items-center justify-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-5 py-3 text-sm font-semibold tracking-tight text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-indigo-400/50 hover:text-slate-950 dark:border-white/[0.05] dark:bg-white/[0.02] dark:text-slate-300 dark:shadow-none dark:hover:border-indigo-400/35 dark:hover:text-white"
              >
                <span
                  className="h-2 w-2 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300"
                  aria-hidden="true"
                />
                <span>{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
