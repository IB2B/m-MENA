import type { Locale } from "@/i18n/config"
import { en, type Dictionary } from "@/i18n/dictionaries/en"

// All page text: src/i18n/dictionaries/en.ts. Server-side only: call it from pages and layouts, then
// pass each section its slice as `t`.
const dictionaries: Record<Locale, Dictionary> = { en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export type { Dictionary }
