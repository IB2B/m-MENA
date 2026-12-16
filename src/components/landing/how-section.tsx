/*
 * "How it works": the 3-step setup week, on charcoal (on white in the English page's light theme). Same 1080px column as the other sections. Cards
 * in a row on desktop, stacked on phones. The only motion is the fade-in as it scrolls into view
 * (.fade-in-view in globals.css).
 *
 * Text: src/i18n/dictionaries/ (how).
 */

import { TrialCta } from "@/components/landing/trial-cta"
import type { Dictionary } from "@/i18n"
import type { HowTone } from "@/i18n/dictionaries/en"

// Card colours: [card, label, title, text]
const TONES: Record<HowTone, readonly [string, string, string, string]> = {
  cream: ["bg-cream", "text-body", "text-ink", "text-body"],
  dark: ["bg-charcoal-card", "text-warm-mute", "text-warm", "text-warm-mute"],
  orange: ["bg-torch-deep", "text-white/85", "text-white", "text-white"],
}

/** The English page: grey cards on white, the last one orange. */
const LIGHT_TONES: typeof TONES = {
  cream: ["bg-cream", "text-body", "text-ink", "text-body"],
  dark: ["bg-cream", "text-body", "text-ink", "text-body"],
  orange: TONES.orange,
}

export function HowSection({ t }: { t: Dictionary }) {
  const copy = t.how
  const light = Boolean(t.trial)
  const tones = light ? LIGHT_TONES : TONES

  return (
    <section aria-labelledby="how-title" className={light ? "bg-white" : "bg-charcoal"}>
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <div className="text-center">
            {/* Same type as the other section titles */}
            <h2
              id="how-title"
              className={`text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance ${light ? "text-ink" : "text-warm"} sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]`}
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className={`block ${light ? "text-mute" : "text-warm-mute"}`}>{copy.title.rest}</span>
            </h2>
          </div>

          <ol className="mt-12 grid gap-4 lg:grid-cols-3">
            {copy.steps.map((step) => {
              const [card, label, title, text] = tones[step.tone]
              return (
                <li key={step.label} className={`rounded-[22px] p-7 ${card}`}>
                  <p className={`text-sm font-medium ${label}`}>{step.label}</p>
                  <h3 className={`mt-4 text-xl leading-snug font-medium tracking-[-0.01em] ${title}`}>{step.title}</h3>
                  <p className={`mt-2 text-[15px] leading-relaxed ${text}`}>{step.text}</p>
                </li>
              )
            })}
          </ol>

          {t.trial && <TrialCta label={t.cta.label} location="how" className="mt-10" />}
        </div>
      </div>
    </section>
  )
}
