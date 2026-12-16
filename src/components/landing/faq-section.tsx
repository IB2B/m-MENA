/*
 * FAQ: an accordion of native <details> sharing one name, so opening one closes the other (no
 * JavaScript; browsers without the shared name just let several stay open). The same questions go to
 * search engines as FAQPage structured data.
 *
 * Text: src/i18n/dictionaries/ (faq). Two answers follow the switches in src/content/flags.ts:
 * - "How much does it cost?" starts with "From €X/month, setup included." when PRICE_FROM is set.
 * - "Is there a contract?" ends with the 30-day money-back line only when MONEY_BACK_CONFIRMED is on.
 */

import { MONEY_BACK_CONFIRMED, PRICE_FROM } from "@/content/flags"
import { Frame } from "@/components/landing/frame"
import { TrialCta } from "@/components/landing/trial-cta"
import { fmt, formatNumber, type Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n"

export function FaqSection({ lang, t }: { lang: Locale; t: Dictionary }) {
  const copy = t.faq
  const items = copy.items.map((item) => {
    if (item.id === "price" && PRICE_FROM !== null) {
      const price = formatNumber(lang, PRICE_FROM)
      return { ...item, a: `${fmt(copy.priceFrom, { price })} ${item.a}` }
    }
    if (item.id === "contract" && MONEY_BACK_CONFIRMED) return { ...item, a: `${item.a} ${copy.moneyBack}` }
    return item
  })

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <section aria-labelledby="faq-title" className="bg-white">
      <script
        type="application/ld+json"
        // Our own config text only; "<" is escaped so it can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <div className="text-center">
            <h2
              id="faq-title"
              className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]"
            >
              {typeof copy.title === "string" ? (
                copy.title
              ) : (
                <>
                  <span className="block">{copy.title.lead}</span>{" "}
                  <span className="block text-mute">{copy.title.rest}</span>
                </>
              )}
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-[760px] border-t border-line ">
            {items.map((item) => (
              <details key={item.q} name="faq" className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-start text-lg leading-snug font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  {/* + turns into − when open */}
                  <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center">
                    <span className="absolute h-0.5 w-3.5 rounded-full bg-ink" />
                    <span className="absolute h-3.5 w-0.5 rounded-full bg-ink transition-transform group-open:scale-y-0 motion-reduce:transition-none" />
                  </span>
                </summary>
                <p className="pe-10 pb-6 text-base leading-relaxed text-body">
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          {t.trial && <TrialCta label={t.cta.label} location="faq" className="mt-10" />}
        </div>
      </Frame>
    </section>
  )
}
