/*
 * TORCH for marketing and sales agencies: top bar and hero. Layout and theme follow the MaxMed site
 * (maxmed-v1: white page, hairline frame, Geist, pill buttons), with TORCH orange where MaxMed uses
 * blue. Hero, top to bottom: eyebrow, big centered title, short paragraph, three points, what's inside
 * every client account, two buttons, call note, trust row, then the dashboard mockup in the video
 * frame. The mockup is HTML/CSS only, and every figure in it is labeled "Example".
 */

import Image from "next/image"
import Link from "next/link"
import { Fragment } from "react"
import {
  ArrowDown,
  ArrowRight,
  Bot,
  CalendarCheck,
  ChartColumnIncreasing,
  Check,
  Lock,
  Megaphone,
  MessagesSquare,
  PanelsTopLeft,
  SquareKanban,
  Star,
  UserRound,
  type LucideIcon,
} from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { CountUp } from "@/components/landing/count-up"
import { Divider, Frame } from "@/components/landing/frame"
import { PlayWhenVisible } from "@/components/landing/play-when-visible"
import { fmt, localizeHref, type Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
// One block per language. Only English is published; for Italian, add an `it` block typed
// `typeof en` and list it in `copies` (and in src/i18n/config.ts).
const en = {
  brand: { name: "TORCH", by: "by Intelligent B2B", homeLabel: "TORCH by Intelligent B2B, home" },
  navCta: "Book a call", // top bar, same booking link as the main button
  eyebrow: "For marketing and sales agencies",
  headline: {
    lead: "Become the agency your clients can't leave.", // first line, black
    rest: "Their whole business runs on your CRM.", // second line, grey
    underline: "can't", // word(s) that get the orange underline
    strike: null as string | null, // word(s) struck through in orange
  },
  subheadline:
    "Open an account for every client, with your logo and your domain. Their WhatsApp, calls, bookings and reviews all run inside it. Our team sets each one up in a week. You charge every month.",
  // What the agency gets (orange checks)
  points: [
    "Monthly income from every client, not one-off projects",
    "Clients see every lead you bring them, and what it turned into",
    "Your brand on everything. TORCH stays invisible.",
  ],
  inside: {
    label: "Inside every client account:",
    // One chip each, in this order. The icons are set in FEATURE_ICONS below, by the same keys.
    features: {
      inbox: "WhatsApp & Instagram inbox",
      ai: "AI replies 24/7",
      bookings: "Bookings & reminders",
      pipeline: "Sales pipeline",
      reviews: "Google reviews",
      campaigns: "WhatsApp & email campaigns",
      websites: "Websites & funnels",
      reports: "Results reports",
    },
    mobileShown: 4, // on phones, only the first chips show, then a "+N more" chip
    more: "+{n} more",
  },
  cta: {
    label: "See it with your logo",
    // The page's utm_* parameters are added to this link (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
    note: "20-minute call. We build your first client account live, with your logo. No contracts.",
  },
  earnings: { label: "See how much you'd earn", href: "#earnings" },
  trust: "Set up by a real team, not a ticket queue.",
  visual: {
    // Read by screen readers instead of the mockup.
    alt: "Example of an agency's own CRM at crm.youragency.it: 12 client accounts live at €197 a month each, €2,364 in monthly recurring income, and a new lead answered on WhatsApp in 42 seconds.",
    address: "crm.youragency.it",
    logoTile: "YOUR AGENCY",
    logoChip: "Your logo",
    panelTitle: "Sub-accounts · 12",
    example: "Example",
    live: "Live",
    price: "€197/mo",
    clients: [
      { name: "Studio Dentistico Rossi", industry: "Dentist" },
      { name: "Casa Nova Immobiliare", industry: "Real estate" },
      { name: "Bella Vita Salon", industry: "Beauty" },
      { name: "Trattoria da Marco", industry: "Restaurant" },
    ],
    more: "+ 8 more clients",
    mrr: { label: "Monthly recurring", value: 2364, currency: "EUR", clients: "12 clients" },
    lead: { title: "New lead answered", time: "0:42", client: "Studio Dentistico Rossi" },
  },
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

const FEATURE_ICONS: Record<keyof (typeof en)["inside"]["features"], LucideIcon> = {
  inbox: MessagesSquare,
  ai: Bot,
  bookings: CalendarCheck,
  pipeline: SquareKanban,
  reviews: Star,
  campaigns: Megaphone,
  websites: PanelsTopLeft,
  reports: ChartColumnIncreasing,
}

/** Bar heights of the small growth chart on the "Monthly recurring" card, left to right (%). */
const BARS = [22, 30, 38, 47, 58, 70, 84, 100]
/** Neutral avatar placeholders of the trust row (no photos of people). */
const AVATARS = ["border border-line bg-white text-mute", "bg-hairline-soft text-mute", "bg-hairline text-body", "bg-ink text-white"]

// Animation timeline (ms). Every animation plays once; with reduced motion they're all off
// (motion-reduce:animate-none) and everything shows in its final state. The headline plays on load;
// the mockup's timeline starts when it scrolls into view (play-when-visible.tsx).
const WORD_STAGGER = 45 // between H1 words
const UNDERLINE_AT = 520
const ROWS_AT = 150
const ROW_STAGGER = 120
const MRR_CARD_AT = 650 // the amount counts up while this card fades in
const BARS_AT = 900
const BAR_STAGGER = 70
const LEAD_CARD_AT = 1250

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })
const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
const pill = `inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors ${ring}`
const chip = "inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm"
const cardShadow = "shadow-[0_16px_40px_-16px_rgba(23,23,23,0.24),0_1px_3px_rgba(23,23,23,0.06)]"

/** Strips trailing punctuation so "CRM." matches "CRM". */
const bare = (word: string) => word.replace(/[^\p{L}\p{N}]+$/u, "")

/** One headline line, word by word: each word fades in after the previous one. */
function Words({
  text,
  first,
  headline,
}: {
  text: string
  first: number // index of this line's first word in the whole headline (for the stagger)
  headline: (typeof en)["headline"]
}) {
  const marked = (list: string | null) => new Set((list ?? "").split(" ").filter(Boolean))
  const underline = marked(headline.underline)
  const strike = marked(headline.strike)

  return text.split(" ").map((word, i) => {
    const line = underline.has(bare(word)) ? "underline" : strike.has(bare(word)) ? "strike" : null
    return (
      <Fragment key={i}>
        {i > 0 && " "}
        {/* The word's box is exactly one line tall, so the underline sits just under the letters. */}
        <span
          className="relative inline-block animate-word-in motion-reduce:animate-none"
          style={delay((first + i) * WORD_STAGGER)}
        >
          {line === "strike" ? <s className="no-underline">{word}</s> : word}
          {line && (
            <span
              aria-hidden="true"
              className={`absolute h-[3px] origin-left animate-draw-line rounded-full bg-torch motion-reduce:animate-none sm:h-1 ${
                line === "underline" ? "inset-x-[0.04em] bottom-[0.02em]" : "inset-x-0 top-[52%]"
              }`}
              style={delay(UNDERLINE_AT)}
            />
          )}
        </span>
      </Fragment>
    )
  })
}

export function AgencyHero({ lang }: { lang: Locale }) {
  const copy = copies[lang]
  const leadWords = copy.headline.lead.split(" ").length
  const features = Object.entries(copy.inside.features) as [keyof typeof FEATURE_ICONS, string][]
  const hiddenOnPhones = features.length - copy.inside.mobileShown

  return (
    <>
      {/* Top bar (MaxMed navbar): logo left, orange pill right */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-10">
          <Link
            href={localizeHref(lang, "/")}
            aria-label={copy.brand.homeLabel}
            className={`flex min-h-11 items-center gap-2 rounded-md ${ring}`}
          >
            <span className="grid size-7 place-items-center rounded-md border border-hairline bg-white">
              <Image src="/brand/torch-mark.png" alt="" width={20} height={20} priority className="size-5" />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-ink">{copy.brand.name}</span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-hairline sm:block" />
            <span className="hidden text-sm text-mute sm:block">{copy.brand.by}</span>
          </Link>
          {/* 36px tall like MaxMed's button; the ::after strip makes the tap area 44px. */}
          <BookingLink
            href={copy.cta.href}
            className={`relative inline-flex h-9 items-center rounded-full bg-torch px-4 text-sm font-medium text-white transition-colors after:absolute after:inset-x-0 after:-inset-y-1 hover:bg-torch-hover ${ring}`}
          >
            {copy.navCta}
          </BookingLink>
        </div>
      </header>

      <section aria-labelledby="hero-title">
        <Frame className="px-5 pt-14 pb-16 text-center sm:px-10 sm:pt-20 sm:pb-20">
          {/* MaxMed's small mono label, in dark grey: orange text this small would be under 4.5:1. */}
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
            {copy.eyebrow}
          </p>

          {/*
            Headline A/B variants (swap into `headline` in the config above):
            A) lead: "Your own software company.", rest: "Without building software."
            B) lead: "Stop being the agency that only runs ads.", rest: "Run your clients' whole sales system."
            Pick the underlined word with `underline` (or none: ""). Sizes as on MaxMed, except 48px
            (52px from 1280px wide) instead of 64px, so each line stays on one line from 1024px wide.
          */}
          <h1
            id="hero-title"
            className="mt-5 text-[40px] leading-[1.08] font-semibold tracking-[-0.05em] text-balance text-ink sm:text-[48px] xl:text-[52px]"
          >
            <span className="block">
              <Words text={copy.headline.lead} first={0} headline={copy.headline} />
            </span>{" "}
            <span className="block text-mute">
              <Words text={copy.headline.rest} first={leadWords} headline={copy.headline} />
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-[620px] text-lg leading-8 tracking-normal text-body">{copy.subheadline}</p>

          {/* Phones and tablets: one under the other. Desktop: three side by side. */}
          <ul className="mx-auto mt-8 flex w-fit max-w-[460px] flex-col gap-3 text-left lg:grid lg:w-auto lg:max-w-[920px] lg:grid-cols-3 lg:gap-8">
            {copy.points.map((point) => (
              <li key={point} className="flex gap-3 text-[15px] leading-snug font-medium text-ink">
                <span
                  aria-hidden="true"
                  className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-torch text-white"
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-9 text-sm font-medium text-body">{copy.inside.label}</p>
          {/* On phones the chips after the first few are hidden from view but still read by screen
              readers; the "+N more" chip is for sighted visitors only. */}
          <ul className="relative mx-auto mt-3 flex max-w-[820px] flex-wrap justify-center gap-2">
            {features.map(([key, label], i) => {
              const Icon = FEATURE_ICONS[key]
              return (
                <li
                  key={key}
                  className={`${chip} text-ink ${i >= copy.inside.mobileShown ? "max-sm:sr-only" : ""}`}
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-torch" />
                  {label}
                </li>
              )
            })}
            {hiddenOnPhones > 0 && (
              <li aria-hidden="true" className={`${chip} text-body sm:hidden`}>
                {fmt(copy.inside.more, { n: hiddenOnPhones })}
              </li>
            )}
          </ul>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <BookingLink
              href={copy.cta.href}
              data-event="cta_click"
              className={`${pill} bg-torch text-white hover:bg-torch-hover`}
            >
              {copy.cta.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </BookingLink>
            <a
              href={copy.earnings.href}
              data-event="earnings_click"
              className={`${pill} bg-hairline-soft text-ink hover:bg-hairline`}
            >
              {copy.earnings.label}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
          <p className="mx-auto mt-4 max-w-[640px] text-sm leading-relaxed text-body">{copy.cta.note}</p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <div aria-hidden="true" className="flex shrink-0 -space-x-2">
              {AVATARS.map((tone) => (
                <span key={tone} className={`grid size-8 place-items-center rounded-full ring-2 ring-white ${tone}`}>
                  <UserRound className="size-4" />
                </span>
              ))}
            </div>
            <p className="text-left text-sm leading-snug font-medium text-ink">{copy.trust}</p>
          </div>
        </Frame>

        <Divider />
        {/* Video frame. It shows the dashboard mockup for now; when the video arrives it goes here
            (the mockup can stay as its poster). */}
        <Frame className="bg-hairline-soft px-4 py-12 sm:px-10 sm:py-16">
          <ClientsMockup copy={copy.visual} lang={lang} />
        </Frame>
        <Divider />
      </section>
    </>
  )
}

// The agency's own CRM: a browser window with its client accounts, the monthly recurring card
// overlapping the bottom-left corner and the "lead answered" card hanging off the top-right. One image
// for screen readers (`alt`), since it's an illustration with example figures.
function ClientsMockup({ copy, lang }: { copy: (typeof en)["visual"]; lang: Locale }) {
  return (
    <PlayWhenVisible
      role="img"
      aria-label={copy.alt}
      className="relative mx-auto w-full max-w-[34rem] pb-20 sm:pb-24"
    >
      <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(23,23,23,0.3),0_2px_8px_rgba(23,23,23,0.05)]">
        {/* Browser bar */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
          <span className="hidden gap-1.5 sm:flex">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-line" />
            ))}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 rounded-full bg-hairline-soft px-3 py-1 text-xs text-body">
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{copy.address}</span>
          </span>
        </div>

        {/* App. The empty space at the bottom is where the monthly recurring card overlaps. */}
        <div className="px-4 pt-5 pb-24 sm:px-6 sm:pt-6 sm:pb-24">
          <div className="relative inline-flex">
            <span className="rounded-xl border-2 border-dashed border-line px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-ink">
              {copy.logoTile}
            </span>
            {/* Sits on the tile's top edge, so the "lead answered" card never covers it on small screens */}
            <span className="absolute -top-2.5 right-2.5 rounded-full border border-line bg-white px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-mute">
              {copy.logoChip}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <p className="text-sm font-semibold text-ink">{copy.panelTitle}</p>
            <span className="font-mono text-[10px] text-mute">{copy.example}</span>
          </div>
          <ul className="mt-1.5 divide-y divide-line">
            {copy.clients.map((client, i) => (
              <li
                key={client.name}
                className="flex animate-row-in items-center justify-between gap-3 py-2.5 motion-reduce:animate-none sm:py-3"
                style={delay(ROWS_AT + i * ROW_STAGGER)}
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-ink sm:text-sm">{client.name}</p>
                  <p className="text-[11px] text-mute sm:text-xs">{client.industry}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <span className="rounded-full bg-hairline-soft px-2 py-0.5 text-[11px] font-medium text-ink">
                    {copy.live}
                  </span>
                  <span className="text-[13px] font-medium text-ink tabular-nums sm:text-sm">{copy.price}</span>
                </div>
              </li>
            ))}
            <li
              className="animate-row-in py-2.5 text-xs text-mute motion-reduce:animate-none sm:py-3"
              style={delay(ROWS_AT + copy.clients.length * ROW_STAGGER)}
            >
              {copy.more}
            </li>
          </ul>
        </div>
      </div>

      {/* Monthly recurring: overlaps the window's bottom-left corner */}
      <div
        data-count-host
        className={`absolute bottom-0 -left-2.5 w-[11.5rem] animate-card-in rounded-[20px] border border-line bg-white p-4 motion-reduce:animate-none sm:-left-7 sm:w-[13.5rem] sm:p-5 ${cardShadow}`}
        style={delay(MRR_CARD_AT)}
      >
        <p className="text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-mute uppercase">
          {copy.mrr.label}
        </p>
        <CountUp
          value={copy.mrr.value}
          currency={copy.mrr.currency}
          lang={lang}
          className="mt-2 block font-mono text-[26px] leading-none font-medium tracking-tight text-ink sm:text-[30px]"
        />
        <div className="mt-1.5 flex items-baseline justify-between gap-2 text-mute">
          <p className="text-xs">{copy.mrr.clients}</p>
          <span className="font-mono text-[10px]">{copy.example}</span>
        </div>
        <div className="mt-3 flex h-9 items-end gap-1">
          {BARS.map((height, i) => (
            <span
              key={i}
              className="flex-1 origin-bottom animate-draw-down rounded-[3px] bg-torch motion-reduce:animate-none"
              style={{ height: `${height}%`, ...delay(BARS_AT + i * BAR_STAGGER) }}
            />
          ))}
        </div>
      </div>

      {/* New lead answered: hangs off the window's top-right, beside the logo tile */}
      <div
        className={`absolute top-[3.25rem] -right-2.5 animate-pop-in rounded-[20px] border border-line bg-white py-3 ps-3 pe-4 motion-reduce:animate-none sm:-right-7 ${cardShadow}`}
        style={delay(LEAD_CARD_AT)}
      >
        <div className="flex items-start gap-2.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-torch text-white">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <div>
            <p className="text-xs font-semibold whitespace-nowrap text-ink sm:text-[13px]">
              {copy.lead.title} · <span className="tabular-nums">{copy.lead.time}</span>
            </p>
            <p className="text-[11px] whitespace-nowrap text-mute sm:text-xs">{copy.lead.client}</p>
          </div>
        </div>
      </div>
    </PlayWhenVisible>
  )
}
