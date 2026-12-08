/*
 * "Inside every client account": what each client gets, as 8 cards (4×2 desktop, 2 columns tablet,
 * 1 column phone). Same MaxMed theme as the hero. Icons only, no mockups; the only motion is a fade-in
 * as the section scrolls into view (.fade-in-view in globals.css).
 */

import {
  ArrowRight,
  Bot,
  CalendarCheck,
  ChartColumnIncreasing,
  Megaphone,
  MessagesSquare,
  PanelsTopLeft,
  SquareKanban,
  Star,
  type LucideIcon,
} from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const en = {
  eyebrow: "Inside every client account",
  title: {
    lead: "Everything your clients need to sell more.", // black
    rest: "Under your name.", // grey
  },
  sub: "Each client gets their own account, with your logo on top. Our team sets it up. You show them the results.",
  // One card each, in this order. Icons are set in ICONS below by the same keys. `forYou` makes the card
  // cream with the badge.
  cards: [
    { key: "inbox", title: "No lead goes unanswered", text: "One inbox for WhatsApp, Instagram, Facebook and email. Missed calls get a text back." },
    { key: "ai", title: "Replies at 11pm on a Sunday", text: "The AI assistant answers questions and books appointments while they sleep." },
    { key: "bookings", title: "Fewer no-shows", text: "Online booking with automatic WhatsApp reminders." },
    { key: "pipeline", title: "Every deal in sight", text: "A simple pipeline from first message to paid." },
    { key: "reviews", title: "More 5-star reviews", text: "Happy customers get asked for a Google review automatically." },
    { key: "campaigns", title: "Old customers come back", text: "WhatsApp, SMS and email campaigns in a few clicks." },
    { key: "websites", title: "Pages that bring leads", text: "Websites and funnels built in. No extra tools." },
    { key: "reports", title: "Proof your work pays", text: "Reports showing every lead you brought and what it turned into.", forYou: true },
  ] as { key: keyof typeof ICONS; title: string; text: string; forYou?: boolean }[],
  forYouBadge: "For you",
  plus: "Plus payments and invoices, social media planner and a mobile app.",
  cta: {
    label: "See it with your logo",
    // Same booking link as the hero; the page's utm_* parameters are added (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
  },
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

const ICONS = {
  inbox: MessagesSquare,
  ai: Bot,
  bookings: CalendarCheck,
  pipeline: SquareKanban,
  reviews: Star,
  campaigns: Megaphone,
  websites: PanelsTopLeft,
  reports: ChartColumnIncreasing,
} satisfies Record<string, LucideIcon>

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"

export function InsideSection({ lang }: { lang: Locale }) {
  const copy = copies[lang]

  return (
    <section aria-labelledby="inside-title" className="bg-white">
      <Frame className="px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>
            {/* Same type as the hero title, one step smaller */}
            <h2
              id="inside-title"
              className="mt-5 text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-mute">{copy.sub}</p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {copy.cards.map((card) => {
              const Icon = ICONS[card.key]
              return (
                <li
                  key={card.key}
                  className={`relative rounded-[20px] border border-line p-6 ${card.forYou ? "bg-cream" : "bg-white"}`}
                >
                  <Icon aria-hidden="true" className="size-6 text-torch" strokeWidth={1.75} />
                  {card.forYou && (
                    <span className="absolute top-6 right-6 rounded-full border border-torch/40 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-torch-ink uppercase">
                      {copy.forYouBadge}
                    </span>
                  )}
                  <h3 className="mt-5 text-lg leading-snug font-medium tracking-[-0.01em] text-ink">{card.title}</h3>
                  {/* #737373 is 4.2:1 on cream, under AA for 15px, so the cream card uses the darker grey */}
                  <p className={`mt-2 text-[15px] leading-relaxed ${card.forYou ? "text-body" : "text-mute"}`}>
                    {card.text}
                  </p>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 text-center lg:mt-12">
            <p className="text-sm text-mute">{copy.plus}</p>
            <BookingLink
              href={copy.cta.href}
              data-event="cta_click"
              data-cta="inside"
              className={`mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-7 text-base font-medium text-ink transition-colors hover:bg-hairline-soft sm:w-auto ${ring}`}
            >
              {copy.cta.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </BookingLink>
          </div>
        </div>
      </Frame>
    </section>
  )
}
