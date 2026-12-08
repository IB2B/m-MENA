// Languages of the site. English is the only one published and lives at the root (/, /book).
// To add a language later: add it here, add its block to every file in src/i18n/dictionaries/ and to
// the "Edit everything here" blocks in the landing components, then list it in generateStaticParams.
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

/** "/privacy" → "/en/privacy" (English, the default, stays "/privacy"). Leaves anchors (#faq) and external URLs alone. */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || locale === defaultLocale) return href
  return href === "/" ? `/${locale}` : `/${locale}${href}`
}

/** Replaces {name} placeholders: fmt("{n} days", { n: 14 }) → "14 days". */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}
