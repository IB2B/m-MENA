// The site is English only, served at the root (/). The [lang] route segment stays so a language can be
// added later: add it here, add its file to src/i18n/dictionaries/ (typed like en.ts) and to
// getDictionary in src/i18n/index.ts. src/proxy.ts follows this list.
export const locales = ["en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Text direction of a language (every published language reads left to right). */
export function dirOf(locale: Locale): "ltr" | "rtl" {
  void locale
  return "ltr"
}

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
}

/** "/privacy" stays "/privacy" in the default language. Leaves anchors (#faq) and external URLs alone. */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || locale === defaultLocale) return href
  return href === "/" ? `/${locale}` : `/${locale}${href}`
}

/** Intl locale of each language: British English (day before month, 24-hour clock). */
export const intlLocale: Record<Locale, string> = {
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
