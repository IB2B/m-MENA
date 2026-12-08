import type { Locale } from "@/i18n/config"

// Page title and description for search engines and link previews.
const en = {
  meta: {
    title: "IntelligentB2B | [Page title for agencies]",
    description: "[Page description: one or two sentences for search results and link previews]",
  },
}

export type CommonDict = typeof en

export const common: Record<Locale, CommonDict> = { en }
