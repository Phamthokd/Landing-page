'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Pause,
  Play,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { PreviewModuleItem, PreviewTabKey } from '@/types/content';
import { AnimatedCounter } from './MotionPrimitives';

const TAB_ORDER: PreviewTabKey[] = ['erp', 'cloud', 'ai'];

const TAB_ICONS: Record<PreviewTabKey, typeof Layers> = {
  erp: Layers,
  cloud: Server,
  ai: Cpu,
};

export function HeroSection() {
  const t = useTranslations('hero');
  const [activeTab, setActiveTab] = useState<PreviewTabKey>('erp');
  const [isAutoCycling, setIsAutoCycling] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoCycling || isHovered) return;

    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const nextIdx = (TAB_ORDER.indexOf(prev) + 1) % TAB_ORDER.length;
        return TAB_ORDER[nextIdx];
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isAutoCycling, isHovered]);

  const panelItems = t.raw(
    `preview.panelData.${activeTab}.items`
  ) as PreviewModuleItem[];

  function handleTabSelect(tab: PreviewTabKey) {
    setActiveTab(tab);
    setIsAutoCycling(false);
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 pb-20 pt-14 dark:border-white/[0.06] sm:pb-28 sm:pt-20"
    >
      {/* Background Effects */}
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75 dark:opacity-60"
        aria-hidden="true"
      />
      <div
        className="bg-radial-spotlight pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div
              className="animate-hero-enter inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-50 px-3.5 py-1.5 text-xs font-medium text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300"
              style={{ animationDelay: '0ms' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-75 dark:bg-cyan-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              </span>
              <span className="font-mono tracking-wide">{t('badge')}</span>
            </div>

            <h1
              className="animate-hero-enter mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]"
              style={{ animationDelay: '90ms' }}
            >
              {t('titleLead')}{' '}
              <span className="text-gradient-tech">{t('titleHighlight')}</span>
            </h1>

            <p
              className="animate-hero-enter mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              style={{ animationDelay: '180ms' }}
            >
              {t('subtitle')}
            </p>

            <div
              className="animate-hero-enter mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              style={{ animationDelay: '260ms' }}
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-indigo-500/35 dark:bg-indigo-500 dark:shadow-xl dark:hover:bg-indigo-400 dark:hover:shadow-indigo-500/40"
              >
                <span
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity group-hover:animate-beam-sweep group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="relative">{t('primaryCta')}</span>
                <ArrowRight
                  className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
              >
                {t('secondaryCta')}
              </a>
            </div>

            <div
              className="animate-hero-enter mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
              style={{ animationDelay: '320ms' }}
            >
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{t('trustNote')}</span>
            </div>

            {/* Key Metrics Row */}
            <div
              className="animate-hero-enter mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8 dark:border-white/10"
              style={{ animationDelay: '380ms' }}
            >
              {(['uptime', 'projects', 'speed'] as const).map((metricKey) => (
                <div key={metricKey}>
                  <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    <AnimatedCounter value={t(`metrics.${metricKey}.value`)} />
                  </div>
                  <div className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400 sm:text-sm">
                    {t(`metrics.${metricKey}.label`)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Architecture Console Preview */}
          <div
            className="animate-hero-enter lg:col-span-6"
            style={{ animationDelay: '200ms' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative">
              {/* Outer Ambient Floating Glow */}
              <div
                className="animate-float-slow pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-transparent to-cyan-400/20 blur-2xl dark:from-indigo-500/25 dark:to-cyan-400/25"
                aria-hidden="true"
              />

              <div className="glass-panel relative overflow-hidden rounded-2xl shadow-xl dark:shadow-2xl">
                {/* Automated Top Border Beam */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="animate-beam-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                </div>

                {/* Window Chrome */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 dark:bg-emerald-400/80" />
                    <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      {t('preview.windowTitle')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAutoCycling((prev) => !prev)}
                      title={isAutoCycling ? 'Pause auto-cycle' : 'Resume auto-cycle'}
                      aria-label={isAutoCycling ? 'Pause auto-cycle' : 'Resume auto-cycle'}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-cyan-300"
                    >
                      {isAutoCycling ? (
                        <Pause className="h-3 w-3" />
                      ) : (
                        <Play className="h-3 w-3" />
                      )}
                    </button>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      {t('preview.status')}
                    </span>
                  </div>
                </div>

                {/* Solution Tabs */}
                <div className="grid grid-cols-3 gap-1.5 border-b border-slate-200 bg-slate-100/80 p-2 dark:border-white/[0.08] dark:bg-black/30">
                  {TAB_ORDER.map((tab) => {
                    const Icon = TAB_ICONS[tab];
                    const isSelected = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => handleTabSelect(tab)}
                        className={`relative flex cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                          isSelected
                            ? 'border border-indigo-500/25 bg-white text-indigo-700 shadow-xs dark:border-indigo-400/30 dark:bg-indigo-500/20 dark:text-white dark:shadow-sm'
                            : 'text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                        <span className="truncate">
                          {t(`preview.tabs.${tab}`)}
                        </span>
                        {isSelected && isAutoCycling && !isHovered && (
                          <span
                            key={`progress-${activeTab}`}
                            className="animate-tab-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Panel Content */}
                <div key={activeTab} className="animate-hero-enter p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="max-w-sm text-sm font-semibold text-slate-900 dark:text-white">
                      {t(`preview.panelData.${activeTab}.heading`)}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-md border border-cyan-500/25 bg-cyan-50 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
                        {t(`preview.panelData.${activeTab}.latency`)}
                      </span>
                      <span className="rounded-md border border-indigo-500/25 bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
                        {t(`preview.panelData.${activeTab}.throughput`)}
                      </span>
                    </div>
                  </div>

                  {/* Pipeline Rows */}
                  <div className="mt-5 space-y-3">
                    {panelItems.map((row, idx) => (
                      <div
                        key={row.name}
                        style={{ animationDelay: `${idx * 70}ms` }}
                        className="animate-hero-enter flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-white/[0.07] dark:bg-white/[0.025] dark:hover:border-indigo-400/30"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <div>
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              {row.name}
                            </div>
                            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                              {row.status}
                            </div>
                          </div>
                        </div>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-700 dark:bg-black/40 dark:text-cyan-300">
                          {row.metric}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Subtle Telemetry Waveform Footer */}
                  <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-100/70 px-4 py-2.5 dark:border-white/[0.06] dark:bg-black/30">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Activity className="h-3.5 w-3.5 animate-pulse text-indigo-600 dark:text-indigo-400" />
                      <span className="font-mono">
                        cluster-telemetry :: ap-southeast-1
                      </span>
                    </div>
                    <div className="flex items-end gap-1" aria-hidden="true">
                      {[45, 75, 55, 90, 65, 100, 80, 92].map((height, idx) => (
                        <span
                          key={idx}
                          style={{
                            height: `${Math.round(height * 0.18)}px`,
                            animationDelay: `${idx * 140}ms`,
                          }}
                          className="animate-equalizer w-1 rounded-full bg-gradient-to-t from-indigo-600 to-cyan-500 dark:from-indigo-500 dark:to-cyan-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
