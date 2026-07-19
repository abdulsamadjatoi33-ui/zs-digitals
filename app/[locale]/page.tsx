import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutExperience } from "@/components/about-experience";
import { getCopy } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: candidate } = await params;
  if (!isLocale(candidate)) return {};
  const locale: Locale = candidate;
  const copy = getCopy(locale);
  return {
    title: copy.meta.aboutTitle,
    description: copy.meta.aboutDescription,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar" } },
    openGraph: { title: copy.meta.aboutTitle, description: copy.meta.aboutDescription, locale: locale === "ar" ? "ar_SA" : "en_US" },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AboutExperience />;
}
