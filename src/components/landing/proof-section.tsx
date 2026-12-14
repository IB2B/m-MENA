/*
 * "Agencies using TORCH": a results row (3 numbers) and testimonial cards from real agencies, between
 * "How it works" and the FAQ. Hidden (SHOW_PROOF in src/content/flags.ts) until real quotes and numbers
 * arrive; while off, nothing renders.
 *
 * Text: src/i18n/dictionaries/ (proof). Safety net: any result or card that still has a TODO in it is
 * never shown, even with the switch on; with nothing real left, the section doesn't render at all.
 */

import { SHOW_PROOF } from "@/content/flags"
import { isTodo } from "@/content/media"
import { Frame } from "@/components/landing/frame"
import type { Dictionary } from "@/i18n"

const isReal = (item: Record<string, string>) => !Object.values(item).some(isTodo)

export function ProofSection({ t }: { t: Dictionary }) {
  const copy = t.proof
  const results = copy.results.filter(isReal)
  const cards = copy.cards.filter(isReal)
  if (!SHOW_PROOF || (results.length === 0 && cards.length === 0)) return null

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
              className="mt-5 text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
          </div>

          {/* Results row: same look as "The numbers" (lines only between cells) */}
          {results.length > 0 && (
            <ul className="mt-12 grid gap-px bg-line sm:grid-cols-3 lg:mt-16">
              {results.map((result) => (
                <li key={result.label} className="bg-white py-6 text-center sm:px-6">
                  <p className="text-[44px] leading-none font-light tracking-[-1.5px] text-ink tabular-nums lg:text-[56px]">
                    {result.value}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-body">{result.label}</p>
                </li>
              ))}
            </ul>
          )}

          {cards.length > 0 && (
            <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3">
              {cards.map((card) => (
                <li key={card.name}>
                  <figure className="flex h-full flex-col rounded-[20px] bg-cream p-7">
                    <blockquote className="flex-1 text-lg leading-relaxed font-light text-ink">
                      <p>&ldquo;{card.quote}&rdquo;</p>
                    </blockquote>
                    <figcaption className="mt-6 text-sm">
                      <span className="block font-medium text-ink">
                        {card.name}, {card.role}
                      </span>
                      <span className="block text-body">
                        {card.agency} · {card.city}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Frame>
    </section>
  )
}
