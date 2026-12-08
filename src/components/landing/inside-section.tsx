/*
 * "Inside TORCH": what the agency gets in its own account, as 8 cards (4×2 desktop, 2 columns tablet,
 * 1 column phone). Same MaxMed theme as the hero. Icons only, no mockups; the only motion is a fade-in
 * as the section scrolls into view (.fade-in-view in globals.css).
 */

import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CreditCard,
  MailCheck,
  Megaphone,
  MessagesSquare,
  SquareKanban,
  Star,
  type LucideIcon,
} from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
const en = {
  eyebrow: "Inside TORCH",
  title: {
    lead: "Everything you need to sign more clients.", // black
    rest: "In one app.", // grey
  },
  sub: "Our team sets it all up in a week. You answer leads and close deals.",
  // One card each, in this order. Icons are set in ICONS below by the same keys. `highlight` makes the
  // card cream.
  cards: [
    { key: "inbox", title: "No lead lost in your DMs", text: "WhatsApp, Instagram, Facebook and email in one inbox. Missed calls get a text back." },
    { key: "ai", title: "Leads answered at 11pm", text: "The AI assistant replies and books discovery calls while you sleep." },
    { key: "bookings", title: "Discovery calls that happen", text: "Online booking with automatic WhatsApp reminders. Fewer no-shows." },
    { key: "pipeline", title: "Every deal in sight", text: "A simple pipeline from first message to signed client." },
    { key: "reviews", title: "More 5-star reviews", text: "Happy clients get asked for a Google review automatically." },
    { key: "campaigns", title: "Old leads come back", text: "WhatsApp, SMS and email campaigns to everyone who said 'not now'." },
    { key: "payments", title: "Get paid on time", text: "Send payment links and invoices from the same app." },
    { key: "followups", title: "No proposal goes cold", text: "Automatic follow-ups on WhatsApp and email until they reply.", highlight: true },
  ] as { key: keyof typeof ICONS; title: string; text: string; highlight?: boolean }[],
  plus: "Plus websites and funnels, social media planner and a mobile app.",
  cta: {
    label: "Book a free setup call",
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
  payments: CreditCard,
  followups: MailCheck,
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
                  className={`relative rounded-[20px] border border-line p-6 ${card.highlight ? "bg-cream" : "bg-white"}`}
                >
                  <Icon aria-hidden="true" className="size-6 text-torch" strokeWidth={1.75} />
                  <h3 className="mt-5 text-lg leading-snug font-medium tracking-[-0.01em] text-ink">{card.title}</h3>
                  {/* #737373 is 4.2:1 on cream, under AA for 15px, so the cream card uses the darker grey */}
                  <p className={`mt-2 text-[15px] leading-relaxed ${card.highlight ? "text-body" : "text-mute"}`}>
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
