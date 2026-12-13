'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { SolutionKey } from '@/types/content';
import { Reveal } from './MotionPrimitives';
import { useSolutionSelection } from './SolutionSelectionContext';

const SOLUTION_OPTIONS: SolutionKey[] = ['custom', 'cloud', 'ai', 'erp'];

export function ContactSection() {
  const t = useTranslations('contact');
  const brand = useTranslations('brand');
  const benefits = t.raw('benefits') as string[];
  const { selectedSolution, setSelectedSolution } = useSolutionSelection();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    setIsSubmitting(false);
    setSubmittedInfo({ name: name.trim(), email: email.trim() });
  }

  function handleReset() {
    setSubmittedInfo(null);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  }

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200/80 bg-gradient-to-b from-slate-100/70 to-slate-50 py-20 dark:border-white/[0.06] dark:from-[#0c0c12] dark:to-[#09090b] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <Reveal direction="left" className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
              {t('eyebrow')}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t('title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('subtitle')}
            </p>

            <ul className="mt-8 space-y-3.5">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200"
                >
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-3 border-t border-slate-200/80 pt-8 text-sm text-slate-600 dark:border-white/[0.08] dark:text-slate-300">
              <div className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 text-indigo-600 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <span>{brand('email')}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 text-indigo-600 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <span>{brand('phone')}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <span>{brand('address')}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {submittedInfo ? (
                <div className="animate-hero-enter py-10 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                    {t('form.successTitle')}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {t('form.successMessage', {
                      name: submittedInfo.name,
                      email: submittedInfo.email,
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex cursor-pointer items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
                  >
                    {t('form.reset')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t('form.nameLabel')} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('form.namePlaceholder')}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 dark:border-white/10 dark:bg-black/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t('form.emailLabel')} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('form.emailPlaceholder')}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 dark:border-white/10 dark:bg-black/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-400"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t('form.companyLabel')}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t('form.companyPlaceholder')}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 dark:border-white/10 dark:bg-black/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-solution"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        {t('form.solutionLabel')}
                      </label>
                      <select
                        id="contact-solution"
                        value={selectedSolution}
                        onChange={(e) =>
                          setSelectedSolution(e.target.value as SolutionKey)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-white/10 dark:bg-[#0d0d14] dark:text-white dark:focus:border-indigo-400"
                      >
                        {SOLUTION_OPTIONS.map((optionKey) => (
                          <option key={optionKey} value={optionKey}>
                            {t(`form.solutionOptions.${optionKey}`)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                    >
                      {t('form.messageLabel')}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t('form.messagePlaceholder')}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500 dark:border-white/10 dark:bg-black/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-indigo-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-500 dark:shadow-xl dark:hover:bg-indigo-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? t('form.submitting') : t('form.submit')}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
