import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { HomeSections } from '@/components/HomeSections';
import { routing } from '@/i18n/routing';

export default async function HomePage({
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
        <HeroSection />
        <HomeSections />
      </main>
      <Footer />
    </div>
  );
}
