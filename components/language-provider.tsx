"use client";

import { createContext, useContext, useMemo } from "react";
import { getCopy } from "@/lib/content";
import { oppositeLocale, type Locale } from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  direction: "ltr" | "rtl";
  copy: ReturnType<typeof getCopy>;
  opposite: Locale;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const value = useMemo(() => {
    const copy = getCopy(locale);
    return { locale, direction: copy.dir, copy, opposite: oppositeLocale(locale) };
  }, [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
