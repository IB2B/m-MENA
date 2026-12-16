/*
 * The numbers: four big figures on light grey, with their sources and the trial button.
 *   85%, 88%, 87%  Zbooni's 2024 MENA cCommerce Report, YouGov poll of 1,000 UAE residents (checked
 *                  2026-12-10). Zbooni sells WhatsApp commerce tools and commissioned the poll.
 *   21x            Lead Response Management Study, Oldroyd & InsideSales.com (not UAE data).
 * Text: src/i18n/dictionaries/ (stats).
 */

import { TrialCta } from "@/components/landing/trial-cta"
import type { Dictionary } from "@/i18n"

const STAT_SOURCE = "https://communicateonline.me/news/85-percent-of-uae-residents-want-businesses-to-use-whatsapp/"

export function StatsSection({ copy, newTab }: { copy: Dictionary["stats"]; newTab: string }) {
  return (
    <section aria-labelledby="stats-title" className="bg-cream">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view text-center">
          <h2
            id="stats-title"
            className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]"
          >
            <span className="block">{copy.title.lead}</span>{" "}
            <span className="block text-mute">{copy.title.rest}</span>
          </h2>

          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.items.map((item) => (
              <li key={item.value}>
                <p className="text-[56px] leading-none font-light tracking-[-0.04em] text-ink tabular-nums lg:text-[64px]">
                  {item.value}
                </p>
                <p className="mx-auto mt-4 max-w-[30ch] text-base leading-relaxed text-balance text-body">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-sm leading-relaxed text-body">
            {copy.sources.label}{" "}
            <a
              href={STAT_SOURCE}
              target="_blank"
              rel="noopener"
              className="rounded-sm underline underline-offset-4 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-torch"
            >
              {copy.sources.linked}
              <span className="sr-only"> {newTab}</span>
            </a>{" "}
            · <bdi dir="ltr">{copy.sources.rest}</bdi>
          </p>

          <TrialCta label={copy.cta} location="stats" className="mt-8" />
        </div>
      </div>
    </section>
  )
}
