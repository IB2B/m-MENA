// Arabic is the main language, served at the root (/); English is at /en. To add a language: add it here,
// add its file to src/i18n/dictionaries/ (typed like en.ts) and to src/i18n/index.ts. src/proxy.ts, the
// language menu and the booking calendar follow this list.
export const locales = ["ar", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "ar"

/** Names in the language menu, each in its own language. */
export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  en: "English",
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Arabic reads right to left. */
export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr"
}

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  ar: "ar_AE",
  en: "en_US",
}

/** "/" stays "/" in the default language and becomes "/en" in English. Leaves anchors (#faq) and external URLs alone. */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || locale === defaultLocale) return href
  return href === "/" ? `/${locale}` : `/${locale}${href}`
}

/** Intl locale of each language: UAE Arabic with Western digits; British English (24-hour clock). */
export const intlLocale: Record<Locale, string> = {
  ar: "ar-AE-u-nu-latn",
  en: "en-GB",
}

/**
 * A number in the page's language: 2900 → "2,900"; 6.9 → "6.9". Grouping is always on.
 * Not for years, postcodes, phone numbers or IDs.
 */
export function formatNumber(locale: Locale, value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(intlLocale[locale], { ...options, useGrouping: "always" }).format(value)
}

/** Replaces {name} placeholders: fmt("{n} days", { n: 14 }) → "14 days". */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}
