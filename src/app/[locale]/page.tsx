import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ArchitectureSection } from '@/components/ArchitectureSection';
import { CaseStudiesSection } from '@/components/CaseStudiesSection';
import { ContactSection } from '@/components/ContactSection';
import { EngagementSection } from '@/components/EngagementSection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { SolutionSelectionProvider } from '@/components/SolutionSelectionContext';
import { SolutionsSection } from '@/components/SolutionsSection';
import { TrustedBySection } from '@/components/TrustedBySection';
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
    <SolutionSelectionProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <TrustedBySection />
          <SolutionsSection />
          <ArchitectureSection />
          <CaseStudiesSection />
          <EngagementSection />
          <FaqSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SolutionSelectionProvider>
  );
}
