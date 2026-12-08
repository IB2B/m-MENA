/*
 * "The numbers": four industry stats between the hero and "Inside TORCH". One row on desktop, 2×2 on
 * tablet, stacked on phones, with thin #E5E5E5 lines between them. Each number counts up once when it
 * scrolls into view (CountUp); the only other motion is the section fade-in.
 *
 * Every number comes from the linked source (checked 2026-12-08):
 *   70%, 14%  SparkToro: "70% of agencies do not have any staff who are dedicated to sales full-time",
 *             "only 14% of agencies describe their sales pipeline as healthy"
 *   21×       LRM study: "a 21-fold decrease in the odds of qualifying" when response goes from 5 to 30 min
 *   3×        Reply.io, 2,900 meetings: 6.9% no-shows same day vs 23% when booked 8+ days out
 */

import { ArrowDown } from "lucide-react"

import { CountUp } from "@/components/landing/count-up"
import { Frame } from "@/components/landing/frame"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const SPARKTORO =
  "https://sparktoro.com/blog/digital-agency-new-business-still-a-concern-referrals-still-rule-for-lead-gen-and-are-sales-pipelines-finally-recovering/"

const en = {
  eyebrow: "The numbers",
  title: {
    lead: "Great at leads for clients.", // black
    rest: "Not so great at your own.", // grey
  },
  sub: "It's not your fault. You're busy doing client work. But it costs you new clients every month.",
  // value counts up from 0; suffix stays put
  stats: [
    {
      value: 70,
      suffix: "%",
      text: "of agencies have nobody working on sales full-time.",
      source: { label: "SparkToro, State of Digital Agencies 2025", href: SPARKTORO },
    },
    {
      value: 14,
      suffix: "%",
      text: "of agencies say their sales pipeline is healthy.",
      source: { label: "SparkToro, State of Digital Agencies 2025", href: SPARKTORO },
    },
    {
      value: 21,
      suffix: "×",
      text: "more likely to qualify a lead when you reply in 5 minutes instead of 30.",
      source: {
        label: "Lead Response Management Study, Oldroyd & InsideSales.com",
        href: "https://www.leadresponsemanagement.org/lrm_study",
      },
    },
    {
      value: 3,
      suffix: "×",
      text: "fewer no-shows when the call happens the same day it's booked, not a week later.",
      source: { label: "Reply.io, 2,900 sales meetings", href: "https://reply.io/fight-demo-no-shows/" },
    },
  ],
  newTab: "(opens in a new tab)", // read by screen readers after each source
  closing:
    "TORCH is the salesperson you don't have. It replies in seconds, books the call while they're still interested, and follows up until they answer.",
  link: { label: "See what's inside", href: "#inside" }, // scrolls to "Inside TORCH"
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"

export function StatsSection({ lang }: { lang: Locale }) {
  const copy = copies[lang]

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
              className="mt-5 text-[32px] leading-[1.1] font-light tracking-[-0.045em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-mute">{copy.sub}</p>
          </div>

          {/* The 1px gaps show the line colour behind the white cells: lines only between stats */}
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {copy.stats.map((stat) => (
              <li key={stat.text} className="flex flex-col bg-white py-8 sm:px-8 lg:px-7 lg:py-4">
                <p className="text-[48px] leading-none font-light tracking-[-1.5px] text-ink tabular-nums lg:text-[64px]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink">{stat.text}</p>
                <a
                  href={stat.source.href}
                  target="_blank"
                  rel="noopener"
                  className={`mt-auto self-start pt-4 font-mono text-[11px] leading-relaxed text-mute underline-offset-2 hover:text-ink hover:underline ${ring}`}
                >
                  {stat.source.label}
                  <span className="sr-only"> {copy.newTab}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 text-center lg:mt-16">
            <p className="mx-auto max-w-[640px] text-xl leading-relaxed text-ink">{copy.closing}</p>
            <a
              href={copy.link.href}
              data-event="cta_click"
              data-cta="stats-inside"
              className={`mt-4 inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-base font-medium text-ink transition-colors hover:bg-hairline-soft ${ring}`}
            >
              {copy.link.label}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </Frame>
    </section>
  )
}
