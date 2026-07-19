import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioExperience } from "@/components/portfolio-experience";
import { getCopy } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: candidate } = await params;
  if (!isLocale(candidate)) return {};
  const locale: Locale = candidate;
  const copy = getCopy(locale);
  return {
    title: copy.meta.portfolioTitle,
    description: copy.meta.portfolioDescription,
    alternates: {
      canonical: `/${locale}/portfolio`,
      languages: { en: "/en/portfolio", ar: "/ar/portfolio" },
    },
    openGraph: { title: copy.meta.portfolioTitle, description: copy.meta.portfolioDescription, locale: locale === "ar" ? "ar_SA" : "en_US" },
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PortfolioExperience />;
}
