/*
 * "The numbers": four industry stats between the hero and "Inside TORCH". One row on desktop, 2×2 on
 * tablet, stacked on phones, with thin #E5E5E5 lines between them. Each number counts up once when it
 * scrolls into view (CountUp); the only other motion is the section fade-in.
 * Screen readers get each stat as one sentence ("85% of UAE residents want…"); the counting number and the
 * visible text are hidden from them, so they never hear a half-counted number.
 *
 * UAE numbers. Every one comes from the linked source (checked 2026-12-10):
 *   85%, 88%, 87%  Zbooni's 2024 MENA cCommerce Report, YouGov poll of 1,000 UAE residents (Communicate
 *                  Online, 12 Feb 2024): "85% of people want all businesses to offer WhatsApp for customer
 *                  support", "88% think WhatsApp is the easiest way to get quick, accurate responses from a
 *                  business", "87% of consumers want businesses to use a real person over a chatbot or AI".
 *                  Zbooni sells WhatsApp commerce tools and commissioned the poll.
 *   91%            2026 Edelman Trust Barometer Special Report, UAE edition (Khaleej Times, 25 Oct 2026):
 *                  "91 per cent of consumers consider trust to be important or critical when deciding what
 *                  to buy"
 *
 * Text after each number and the source labels: src/i18n/dictionaries/ (stats.items, stats.sources).
 * Numbers and links stay here, the same in every language; numbers are written the language's way
 * (formatNumber: "2,900").
 */

import { ArrowDown } from "lucide-react"

import { CountUp } from "@/components/landing/count-up"
import { Frame } from "@/components/landing/frame"
import { fmt, formatNumber, type Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n"
import type { StatKey } from "@/i18n/dictionaries/en"

// ─── Numbers and sources (not translated) ──────────────────────────────────────────────────────
const ZBOONI = {
  href: "https://communicateonline.me/news/85-percent-of-uae-residents-want-businesses-to-use-whatsapp/",
  numbers: { people: 1000 },
}

// value counts up from 0; suffix stays put. numbers: values for the {placeholders} in the source label.
const STATS: { key: StatKey; value: number; suffix: string; source: { href: string; numbers?: Record<string, number> } }[] = [
  { key: "whatsapp-wanted", value: 85, suffix: "%", source: ZBOONI },
  { key: "whatsapp-fastest", value: 88, suffix: "%", source: ZBOONI },
  { key: "real-person", value: 87, suffix: "%", source: ZBOONI },
  {
    key: "trust",
    value: 91,
    suffix: "%",
    source: { href: "https://www.khaleejtimes.com/business/uae-consumers-prioritise-trust-but-relevance-now-drives-brand-choice" },
  },
]
// ────────────────────────────────────────────────────────────────────────────────────────────────

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

export function StatsSection({ lang, t }: { lang: Locale; t: Dictionary }) {
  const copy = t.stats
  const num = (n: number) => formatNumber(lang, n)

  return (
    <section aria-labelledby="stats-title" className="bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            <h2
              id="stats-title"
              className="mt-5 text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-mute">{copy.sub}</p>
          </div>

          {/* The 1px gaps show the line colour behind the white cells: lines only between stats */}
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {STATS.map((stat) => {
              const text = copy.items[stat.key]
              const numbers = Object.fromEntries(Object.entries(stat.source.numbers ?? {}).map(([k, n]) => [k, num(n)]))
              const sourceLabel = fmt(copy.sources[stat.key], numbers)
              return (
                <li key={stat.key} className="flex flex-col bg-white py-8 sm:px-8 lg:px-7 lg:py-4">
                  {/* One label per stat for screen readers */}
                  <p className="sr-only">
                    {num(stat.value)}
                    {stat.suffix} {text}
                  </p>
                  <p aria-hidden="true" className="text-[48px] leading-none font-light tracking-[-1.5px] text-ink tabular-nums lg:text-[64px]">
                    <CountUp value={stat.value} suffix={stat.suffix} locale={lang} />
                  </p>
                  <p aria-hidden="true" className="mt-4 text-base leading-relaxed text-ink">
                    {text}
                  </p>
                  <a
                    href={stat.source.href}
                    target="_blank"
                    rel="noopener"
                    className={`mt-auto self-start pt-4 font-mono text-[11px] leading-relaxed text-mute underline-offset-2 hover:text-ink hover:underline ${ring}`}
                  >
                    <span className="sr-only">{copy.source} </span>
                    {sourceLabel}
                    <span className="sr-only"> {copy.newTab}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-12 text-center lg:mt-16">
            <p className="mx-auto max-w-[640px] text-xl leading-relaxed text-ink">{copy.closing}</p>
            <a
              href="#inside"
              data-event="cta_click"
              data-cta="stats-inside"
              className={`mt-4 inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-base font-medium text-ink transition-colors hover:bg-hairline-soft ${ring}`}
            >
              {copy.link}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </Frame>
    </section>
  )
}
