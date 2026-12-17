import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SolutionDetailView } from '@/components/SolutionDetailView';
import { getSolutionBySlug, SOLUTIONS_REGISTRY } from '@/config/site';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SOLUTIONS_REGISTRY.map((solution) => ({
      locale,
      slug: solution.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const solution = getSolutionBySlug(slug);
  if (!solution) {
    return {};
  }

  const messages = await getMessages({ locale });
  const content = messages.solutionDetails[solution.slug];
  const localizedPath = routing.pathnames[`/giai-phap/${solution.slug}`];

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      languages: {
        vi: localizedPath.vi,
        en: `/en${localizedPath.en}`,
      },
    },
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const solution = getSolutionBySlug(slug);
  if (!solution) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div id="app">
      <Header />
      <main id="noi-dung" tabIndex={-1} style={{ outline: 0 }}>
        <SolutionDetailView
          solutionId={solution.id}
          slug={solution.slug}
          icon={solution.icon}
        />
      </main>
      <Footer />
    </div>
  );
}
