import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource-variable/ibm-plex-sans/index.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/noto-kufi-arabic/500.css";
import "@fontsource/noto-kufi-arabic/600.css";
import "../globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { KineticCursor } from "@/components/kinetic-cursor";
import { RouteVeil } from "@/components/route-veil";
import { SiteChrome } from "@/components/site-chrome";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TapestryCanvas } from "@/components/tapestry/tapestry-canvas";
import { isLocale, locales, type Locale } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://zsdigitals.com"),
  title: { default: "ZS Digitals", template: "%s · ZS Digitals" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F1EBDD",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: candidate } = await params;
  if (!isLocale(candidate)) notFound();
  const locale: Locale = candidate;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body data-locale={locale}>
        <LanguageProvider locale={locale}>
          <SmoothScroll />
          <KineticCursor />
          <TapestryCanvas />
          <SiteChrome />
          <RouteVeil />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
