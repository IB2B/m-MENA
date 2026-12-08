import type { Locale } from "@/i18n/config"

// Page title and description for search engines and link previews.
const en = {
  meta: {
    title: "TORCH for agencies | The CRM we set up for you",
    description: "The CRM we set up for you. Calls, WhatsApp, bookings and reviews in one app. Live in a week, no contracts.",
  },
}

export type CommonDict = typeof en

export const common: Record<Locale, CommonDict> = { en }
