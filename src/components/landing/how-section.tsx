/*
 * "How it works": the 3-step setup week, on charcoal. Same 1080px column as the other sections. Cards
 * in a row on desktop, stacked on phones. The only motion is the fade-in as it scrolls into view
 * (.fade-in-view in globals.css).
 *
 * Text: src/i18n/dictionaries/ (how). The support languages below are written in their own language.
 */

import { CalendarDays } from "lucide-react"

import { MONEY_BACK_CONFIRMED } from "@/content/flags"
import type { Dictionary } from "@/i18n"
import type { HowTone } from "@/i18n/dictionaries/en"

/** Support languages in the note, each marked with its own language for screen readers. */
const SUPPORT_LANGUAGES = [
  { name: "Italiano", lang: "it" },
  { name: "English", lang: "en" },
  { name: "Français", lang: "fr" },
  { name: "العربية", lang: "ar" },
]

// Card colours: [card, label, title, text]
const TONES: Record<HowTone, readonly [string, string, string, string]> = {
  cream: ["bg-cream", "text-body", "text-ink", "text-body"],
  dark: ["bg-charcoal-card", "text-warm-mute", "text-warm", "text-warm-mute"],
  orange: ["bg-torch-deep", "text-white/85", "text-white", "text-white"],
}

export function HowSection({ t }: { t: Dictionary }) {
  const copy = t.how

  return (
    <section aria-labelledby="how-title" className="bg-charcoal">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-warm-mute uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            {/* Same type as the other section titles */}
            <h2
              id="how-title"
              className="mt-5 text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-warm sm:text-[40px] lg:text-[44px]"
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
            <a
              href="#book"
              data-event="cta_click"
              data-cta="how"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-warm/5 px-6 text-base font-medium text-warm outline-none transition-colors hover:bg-warm/10 focus-visible:ring-2 focus-visible:ring-warm focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal sm:w-auto"
            >
              <CalendarDays aria-hidden="true" className="size-[18px]" />
              {t.cta.label}
            </a>
            <p className="mx-auto mt-4 max-w-[560px] text-sm leading-relaxed text-balance text-warm-mute">
              {MONEY_BACK_CONFIRMED ? (
                t.cta.moneyBackNote
              ) : (
                <>
                  {copy.note.before}{" "}
                  {SUPPORT_LANGUAGES.map((language, i) => (
                    <span key={language.lang}>
                      {i > 0 && (i === SUPPORT_LANGUAGES.length - 1 ? ` ${copy.note.and} ` : ", ")}
                      <span lang={language.lang} dir={language.lang === "ar" ? "rtl" : undefined}>
                        {language.name}
                      </span>
                    </span>
                  ))}
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
