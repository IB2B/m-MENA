/*
 * "Agencies using TORCH": 3 results from real agencies. Switched off (showProof = false) until real
 * quotes and numbers arrive; while off, nothing renders.
 */

import { Frame } from "@/components/landing/frame"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
/** Turn on only once every card below holds a real agency's words and numbers, with their OK. */
export const showProof = false

const en = {
  eyebrow: "Agencies using TORCH",
  title: "Real agencies. Real numbers.",
  // TODO: replace all three with real agencies (quote of 2 lines max, their numbers), then set
  // showProof = true. These are placeholders and must never be published.
  cards: [
    { quote: "TODO quote", name: "TODO name", agency: "TODO agency", city: "TODO city", number: "+38%", label: "discovery calls booked" },
    { quote: "TODO quote", name: "TODO name", agency: "TODO agency", city: "TODO city", number: "TODO", label: "TODO label" },
    { quote: "TODO quote", name: "TODO name", agency: "TODO agency", city: "TODO city", number: "TODO", label: "TODO label" },
  ],
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

/** Safety net: a card with TODO left in it is never shown, even with showProof on. */
const isReal = (card: (typeof en)["cards"][number]) => !Object.values(card).some((value) => /TODO/i.test(value))

export function ProofSection({ lang }: { lang: Locale }) {
  const cards = copies[lang].cards.filter(isReal)
  if (!showProof || cards.length === 0) return null
  const copy = copies[lang]

  return (
    <section aria-labelledby="proof-title" className="bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            <h2
              id="proof-title"
              className="mt-5 text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              {copy.title}
            </h2>
          </div>

          <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
            {cards.map((card) => (
              <li key={card.name} className="flex flex-col rounded-[20px] border border-line bg-white p-7">
                <p className="text-[40px] leading-none font-semibold tracking-[-0.04em] text-ink">{card.number}</p>
                <p className="mt-2 text-sm text-mute">{card.label}</p>
                <blockquote className="mt-6 line-clamp-2 flex-1 text-base leading-relaxed text-ink">
                  &ldquo;{card.quote}&rdquo;
                </blockquote>
                <p className="mt-6 text-sm font-medium text-ink">{card.name}</p>
                <p className="text-sm text-mute">
                  {card.agency} · {card.city}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  )
}
