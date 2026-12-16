/*
 * Arabic page only (the English one has stats-section.tsx and features-section.tsx instead).
 * What TORCH does, in three cards: answers, books, follows up. Then one sourced number and a link to the
 * CRM site, which has the full feature list. Kept to three on purpose: don't grow this back into a grid.
 *
 * The number: "85% of people want all businesses to offer WhatsApp for customer support", Zbooni's 2024
 * MENA cCommerce Report, YouGov poll of 1,000 UAE residents (checked 2026-12-10). Zbooni sells WhatsApp
 * commerce tools and commissioned the poll.
 *
 * Text: src/i18n/dictionaries/ (inside, crm).
 */

import { ArrowUpRight, CalendarCheck, MailCheck, MessagesSquare, type LucideIcon } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import type { Dictionary } from "@/i18n"
import type { InsideCardKey, InsideCopy } from "@/i18n/dictionaries/en"

/** Also linked under the English page's numbers (stats-section.tsx). */
export const STAT_SOURCE = "https://communicateonline.me/news/85-percent-of-uae-residents-want-businesses-to-use-whatsapp/"

const ICONS: Record<InsideCardKey, LucideIcon> = {
  answer: MessagesSquare,
  book: CalendarCheck,
  followup: MailCheck,
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

export function InsideSection({ copy, t }: { copy: InsideCopy; t: Dictionary }) {
  return (
    <section id="inside" aria-labelledby="inside-title" className="scroll-mt-[68px] bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <h2
            id="inside-title"
            className="text-center text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]"
          >
            <span className="block">{copy.title.lead}</span> <span className="block text-mute">{copy.title.rest}</span>
          </h2>

          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {copy.cards.map((card) => {
              const Icon = ICONS[card.key]
              return (
                <li key={card.key} className="rounded-[20px] bg-cream p-7">
                  <Icon aria-hidden="true" className="size-6 text-torch" strokeWidth={1.75} />
                  <h3 className="mt-6 text-xl leading-snug font-medium tracking-[-0.01em] text-ink">{card.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-body">{card.text}</p>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 text-center">
            <p className="text-base leading-relaxed text-ink">
              {copy.stat}{" "}
              <a
                href={STAT_SOURCE}
                target="_blank"
                rel="noopener"
                className={`rounded-sm text-sm whitespace-nowrap text-mute underline underline-offset-4 hover:text-ink ${ring}`}
              >
                <bdi dir="ltr">{copy.statSource}</bdi>
                <span className="sr-only"> {t.booking.newTab}</span>
              </a>
            </p>
            <BookingLink
              href={t.crm.href}
              target="_blank"
              rel="noopener"
              data-event="crm_click"
              data-cta="inside"
              className={`mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-5 text-base font-medium text-ink transition-colors hover:bg-hairline-soft ${ring}`}
            >
              {t.crm.more}
              <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              <span className="sr-only"> {t.booking.newTab}</span>
            </BookingLink>
          </div>
        </div>
      </Frame>
    </section>
  )
}
