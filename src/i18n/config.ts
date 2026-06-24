export const locales = ["vi", "en", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";
export const LOCALE_STORAGE_KEY = "astee-horie-locale";

export const localeLabels: Record<Locale, { flag: string; label: string }> = {
  vi: { flag: "🇻🇳", label: "VI" },
  en: { flag: "🇺🇸", label: "EN" },
  ja: { flag: "🇯🇵", label: "JP" },
};
