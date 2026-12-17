import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RuleEngineGuideView } from '@/components/RuleEngineGuideView';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'ruleEngineGuide' });
  const localizedPath = routing.pathnames['/engine-luat-la-gi'];

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      languages: {
        vi: localizedPath.vi,
        en: `/en${localizedPath.en}`,
      },
    },
  };
}

export default async function RuleEngineGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div id="app">
      <Header />
      <main id="noi-dung" tabIndex={-1} style={{ outline: 0 }}>
        <RuleEngineGuideView />
      </main>
      <Footer />
    </div>
  );
}
