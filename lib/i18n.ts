export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const localeCookie = "zs-locale";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function oppositeLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

export function localePath(locale: Locale, path = "") {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${cleanPath}`;
}

export function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "en";

  const preferred = acceptLanguage
    .toLowerCase()
    .split(",")
    .map((entry) => {
      const [code, quality] = entry.trim().split(";q=");
      return { code, quality: quality ? Number(quality) : 1 };
    })
    .filter((entry) => Number.isFinite(entry.quality))
    .sort((a, b) => b.quality - a.quality);

  return preferred.find((entry) => entry.code === "ar" || entry.code.startsWith("ar-")) ? "ar" : "en";
}
