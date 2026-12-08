/*
 * "How it works": the 3-step setup week, on charcoal. Same layout grid as the other sections (1080px
 * frame with rails, dimmed for the dark background). Cards in a row on desktop, stacked on phones. The
 * only motion is the fade-in as it scrolls into view (.fade-in-view in globals.css).
 */

import { CalendarDays } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const en = {
  eyebrow: "How it works",
  title: {
    lead: "Live in a week.", // warm white
    rest: "We do the hard part.", // muted
  },
  // In order. `tone` picks the card colours: cream, dark or orange.
  steps: [
    {
      tone: "cream",
      label: "Day 1",
      title: "Book a 20-minute call",
      text: "We look at how leads reach you today and build your first booking page live on the call.",
    },
    {
      tone: "dark",
      label: "Days 2–6",
      title: "We set everything up",
      text: "Your WhatsApp, Instagram, email and calendar connected. Pipeline, follow-ups and reminders ready. You don't touch anything.",
    },
    {
      tone: "orange",
      label: "Day 7 · Live",
      title: "You start closing",
      text: "Every new lead gets an answer in seconds and a follow-up until they reply. You just show up to the calls.",
    },
  ] as { tone: keyof typeof TONES; label: string; title: string; text: string }[],
  cta: {
    label: "Book a free setup call",
    // Same booking link as the hero; the page's utm_* parameters are added (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
  },
  // The note under the button. Each language name is marked with its own language for screen readers.
  note: {
    before: "Setup included · No contracts · Support in",
    languages: [
      { name: "Italiano", lang: "it" },
      { name: "English", lang: "en" },
      { name: "Français", lang: "fr" },
      { name: "العربية", lang: "ar" },
    ],
    and: "and",
  },
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

// Card colours: [card, label, title, text]
const TONES = {
  cream: ["bg-cream", "text-body", "text-ink", "text-body"],
  dark: ["bg-charcoal-card", "text-warm-mute", "text-warm", "text-warm-mute"],
  orange: ["bg-torch-deep", "text-white/85", "text-white", "text-white"],
} as const

export function HowSection({ lang }: { lang: Locale }) {
  const copy = copies[lang]
  const languages = copy.note.languages

  return (
    <section aria-labelledby="how-title" className="bg-charcoal">
      <div className="mx-auto max-w-[1080px] border-x border-white/10 px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-warm-mute uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            {/* Same type as the other section titles */}
            <h2
              id="how-title"
              className="mt-5 text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-balance text-warm sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-warm-mute">{copy.title.rest}</span>
            </h2>
          </div>

          <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
            {copy.steps.map((step) => {
              const [card, label, title, text] = TONES[step.tone]
              return (
                <li key={step.label} className={`rounded-[22px] p-7 ${card}`}>
                  <p className={`font-mono text-xs font-semibold tracking-wider uppercase ${label}`}>{step.label}</p>
                  <h3 className={`mt-4 text-xl leading-snug font-medium tracking-[-0.01em] ${title}`}>{step.title}</h3>
                  <p className={`mt-2 text-[15px] leading-relaxed ${text}`}>{step.text}</p>
                </li>
              )
            })}
          </ol>

          <div className="mt-10 text-center lg:mt-12">
            <BookingLink
              href={copy.cta.href}
              data-event="cta_click"
              data-cta="how"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-warm/5 px-6 text-base font-medium text-warm outline-none transition-colors hover:bg-warm/10 focus-visible:ring-2 focus-visible:ring-warm focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal sm:w-auto"
            >
              <CalendarDays aria-hidden="true" className="size-[18px]" />
              {copy.cta.label}
            </BookingLink>
            <p className="mx-auto mt-4 max-w-[560px] text-sm leading-relaxed text-balance text-warm-mute">
              {copy.note.before}{" "}
              {languages.map((language, i) => (
                <span key={language.lang}>
                  {i > 0 && (i === languages.length - 1 ? ` ${copy.note.and} ` : ", ")}
                  <span lang={language.lang} dir={language.lang === "ar" ? "rtl" : undefined}>
                    {language.name}
                  </span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
