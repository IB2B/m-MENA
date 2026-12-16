/*
 * The 14-day offer (English page), before the FAQ, on light grey. Two cards side by side (stacked on phones):
 * a receipt of the 12 tools TORCH replaces, every line crossed out in orange, then the peach card with
 * everything included and the trial button. Text: src/i18n/dictionaries/en.ts (offer).
 */

import { Check } from "lucide-react"

import { Eyebrow, TrialCta } from "@/components/landing/trial-cta"
import type { Dictionary } from "@/i18n"

export function OfferSection({ copy }: { copy: NonNullable<Dictionary["offer"]> }) {
  const { receipt, card } = copy

  return (
    <section aria-labelledby="offer-title" className="bg-cream">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <div className="text-center">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2
              id="offer-title"
              className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-balance text-body">{copy.text}</p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-[22px] border border-line bg-white p-7 sm:p-10">
              <h3 className="text-2xl leading-snug font-medium tracking-[-0.02em] text-balance text-ink">
                {receipt.title.lead} <span className="text-mute">{receipt.title.rest}</span>
              </h3>
              <p className="mt-3 text-base leading-relaxed text-body">{receipt.text}</p>

              <p className="mt-7 border-t border-dashed border-ink/20 pt-6 text-sm font-medium text-body">{receipt.label}</p>
              <ul className="mt-4 mb-7 grid grid-cols-2 gap-x-6 gap-y-3">
                {receipt.tools.map((tool) => (
                  <li key={tool} className="text-[15px] leading-relaxed text-ink">
                    <s className="decoration-torch decoration-[1.5px]">{tool}</s>
                  </li>
                ))}
              </ul>

              <p className="mt-auto flex items-baseline justify-between gap-4 border-t border-dashed border-ink/20 pt-6 text-lg font-medium text-ink">
                <span>{receipt.total.label}</span>
                <span className="shrink-0">{receipt.total.value}</span>
              </p>
            </div>

            <div className="flex flex-col rounded-[22px] bg-peach p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl leading-snug font-medium tracking-[-0.02em] text-ink">{card.title}</h3>
                <p className="rounded-full bg-torch-deep px-3 py-1 text-[13px] font-medium text-white">{card.badge}</p>
              </div>
              <ul className="mt-7 mb-8 space-y-3.5">
                {card.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-relaxed text-ink">
                    <Check aria-hidden="true" className="mt-[3px] size-5 shrink-0 text-torch" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <p className="border-t border-torch/15 pt-6 text-sm leading-relaxed text-balance text-body">{card.footer}</p>
                <TrialCta label={card.cta} location="offer" wide className="mt-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
