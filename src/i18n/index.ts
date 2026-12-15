import type { Locale } from "@/i18n/config"
import { ar } from "@/i18n/dictionaries/ar"
import { en, type Dictionary } from "@/i18n/dictionaries/en"

// All page text: src/i18n/dictionaries/ (ar.ts, en.ts). Server-side only: call it from pages and layouts, then
// pass each section its slice as `t`.
const dictionaries: Record<Locale, Dictionary> = { ar, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export type { Dictionary }
