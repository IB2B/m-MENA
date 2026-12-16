/*
 * TORCH next to a DIY CRM and doing it by hand (English page): a white card on light grey, with the TORCH
 * column as one peach block running through it. On phones the table scrolls sideways inside its own box, not the
 * page, and the first column stays in view; the box takes keyboard focus so the arrow keys scroll it too.
 * Text: src/i18n/dictionaries/en.ts (compare).
 */

import Image from "next/image"
import { Check, Minus } from "lucide-react"

import { TrialCta } from "@/components/landing/trial-cta"
import type { Dictionary } from "@/i18n"

/** A cell of the two other columns: a grey dash, then the words. */
function Other({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <Minus aria-hidden="true" className="size-4 shrink-0 text-ink/30" />
      {children}
    </span>
  )
}

export function CompareSection({ copy }: { copy: NonNullable<Dictionary["compare"]> }) {
  const [torch, ...others] = copy.columns
  const last = copy.rows.length - 1

  return (
    <section aria-labelledby="compare-title" className="bg-cream">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <h2
            id="compare-title"
            className="text-center text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
          >
            <span className="block">{copy.title.lead}</span> <span className="block text-mute">{copy.title.rest}</span>
          </h2>

          <div className="mt-12 overflow-hidden rounded-[22px] border border-line bg-white">
            <div
              role="region"
              aria-labelledby="compare-title"
              tabIndex={0}
              className="overflow-x-auto rounded-[22px] outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-inset"
            >
              {/* Separate borders: rounded cells and a sticky column need them */}
              <table className="w-full min-w-[660px] table-fixed border-separate border-spacing-0 text-[15px] leading-snug sm:min-w-[760px] sm:text-base">
                <colgroup>
                  <col className="w-[148px] sm:w-[34%]" />
                  <col className="w-[164px] sm:w-[22%]" />
                  <col />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 z-10 bg-white p-4 sm:px-8">
                      <span className="sr-only">{copy.feature}</span>
                    </th>
                    <th scope="col" className="pt-3 text-start">
                      <span className="flex items-center gap-2.5 rounded-t-[16px] bg-peach px-5 py-5 text-lg font-medium tracking-[-0.02em] text-ink sm:px-6">
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white">
                          <Image src="/brand/torch-mark.png" alt="" width={20} height={20} className="size-5" />
                        </span>
                        {torch}
                      </span>
                    </th>
                    {others.map((column) => (
                      <th key={column} scope="col" className="px-5 pt-3 text-start font-medium text-body sm:px-7">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.rows.map((row, i) => (
                    <tr key={row.name}>
                      <th
                        scope="row"
                        className={`sticky left-0 z-10 border-t border-line bg-white px-4 py-5 text-start font-medium text-ink sm:px-8 sm:py-6 ${i === last ? "pb-8 sm:pb-9" : ""}`}
                      >
                        {row.name}
                      </th>
                      {/* The last row leaves 12px under the peach block, as above it; its other cells add the same to stay level */}
                      <td className={`h-px p-0 ${i === last ? "pb-3" : ""}`}>
                        <span
                          className={`flex h-full items-center gap-2.5 border-t border-torch/15 bg-peach px-5 py-5 font-medium text-ink sm:px-6 sm:py-6 ${
                            i === last ? "rounded-b-[16px]" : ""
                          }`}
                        >
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-torch">
                            <Check aria-hidden="true" className="size-3.5 text-white" strokeWidth={3} />
                          </span>
                          {row.torch || <span className="sr-only">{copy.yes}</span>}
                        </span>
                      </td>
                      <td className={`border-t border-line px-5 py-5 text-body sm:px-7 sm:py-6 ${i === last ? "pb-8 sm:pb-9" : ""}`}>
                        <Other>{row.diy}</Other>
                      </td>
                      <td className={`border-t border-line px-5 py-5 text-body sm:px-7 sm:py-6 ${i === last ? "pb-8 sm:pb-9" : ""}`}>
                        <Other>{row.hand}</Other>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <TrialCta label={copy.cta} location="compare" className="mt-10" />
        </div>
      </div>
    </section>
  )
}
