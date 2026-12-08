/*
 * TORCH for marketing and sales agencies: the hero (top bar, headline, offer, CTA, trust row and the
 * "your own CRM" mockup). Brand: cream background, ink text, one orange (--torch) for the CTA, the
 * checks, the underline and the chart. The mockup is HTML/CSS only, and every figure in it is labeled
 * "Example".
 */

import Image from "next/image"
import Link from "next/link"
import { Fragment } from "react"
import { ArrowDown, ArrowRight, Check, Lock, UserRound } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { CountUp } from "@/components/landing/count-up"
import { localizeHref, type Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
// One block per language. Only English is published; for Italian, add an `it` block typed
// `typeof en` and list it in `copies` (and in src/i18n/config.ts).
const en = {
  brand: { name: "TORCH", by: "by Intelligent B2B", homeLabel: "TORCH by Intelligent B2B, home" },
  navCta: "Book a call", // ghost link in the top bar, same booking link as the main button
  eyebrow: "For marketing and sales agencies",
  headline: {
    lead: "Sell your own CRM.", // first line, ink
    rest: "We build it, you keep the monthly fee.", // second line, grey
    underline: "own", // word(s) in the headline that get the orange underline
    strike: null as string | null, // word(s) struck through in orange (variant A below)
  },
  subheadline:
    "Give every client a WhatsApp CRM with your logo and your domain. Our team sets up each account in a week. You set the price, keep the margin, and your clients stop losing the leads you bring them.",
  points: [
    "Your logo, your domain, your price",
    "Every client set up by our team, live in a week",
    "Clients who stay longer, because every lead gets a reply on WhatsApp in seconds",
  ],
  cta: {
    label: "Book a partner call",
    // The page's utm_* parameters are added to this link when it is clicked (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
    note: "20 minutes. We set up your first client live on the call. No contracts.",
  },
  earnings: { label: "See how much you'd earn", href: "#earnings" },
  trust: {
    text: "Set up by a real team, not a ticket queue.",
    capacity: "We onboard 5 new agencies a week", // shown when showCapacityLine is true
  },
  visual: {
    // Read by screen readers instead of the mockup.
    alt: "Example of an agency's own CRM at crm.youragency.it: 12 clients live at €197 a month each, €2,364 in monthly recurring income, and a new lead answered on WhatsApp in 42 seconds.",
    address: "crm.youragency.it",
    logoTile: "YOUR AGENCY",
    logoChip: "Your logo",
    panelTitle: "Clients",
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

/** Second line of the trust row ("We onboard 5 new agencies a week"). */
const showCapacityLine = true

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

/** Bar heights of the small growth chart on the "Monthly recurring" card, left to right (%). */
const BARS = [22, 30, 38, 47, 58, 70, 84, 100]
/** Neutral avatar placeholders of the trust row (no photos of people). */
const AVATARS = ["bg-white text-ink-muted", "bg-line text-ink-muted", "bg-ink/15 text-ink-soft", "bg-ink text-white"]

// Animation timeline (ms after load). Every animation plays once; with reduced motion they're all off
// (motion-reduce:animate-none) and everything shows in its final state.
const WORD_STAGGER = 45 // between H1 words
const UNDERLINE_AT = 520
const ROWS_AT = 400
const ROW_STAGGER = 120
const MRR_CARD_AT = 900 // the amount counts up while this card fades in
const BARS_AT = 1150
const BAR_STAGGER = 70
const LEAD_CARD_AT = 1500

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })
const ring =
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
const cardShadow = "shadow-[0_16px_40px_-16px_rgba(27,22,19,0.28),0_1px_3px_rgba(27,22,19,0.06)]"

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
              className={`absolute h-[3px] origin-left animate-draw-line rounded-full bg-torch motion-reduce:animate-none ${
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

  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip bg-cream text-ink">
      {/* Top bar: TORCH lockup (same as the TORCH site), ghost "Book a call" */}
      <header className="mx-auto flex max-w-[75rem] items-center justify-between gap-4 px-5 py-3 sm:px-8 sm:py-4">
        <Link
          href={localizeHref(lang, "/")}
          aria-label={copy.brand.homeLabel}
          className={`flex min-h-11 items-center gap-2.5 rounded-lg ${ring}`}
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-line bg-white">
            <Image src="/brand/torch-mark.png" alt="" width={24} height={24} priority className="size-6" />
          </span>
          <span className="text-base font-semibold tracking-tight">{copy.brand.name}</span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-ink/15 sm:block" />
          <span className="hidden text-sm text-ink-soft sm:block">{copy.brand.by}</span>
        </Link>
        <BookingLink
          href={copy.cta.href}
          className={`inline-flex min-h-11 items-center rounded-[14px] px-4 text-[15px] font-medium transition-colors hover:bg-ink/5 ${ring}`}
        >
          {copy.navCta}
        </BookingLink>
      </header>

      <div className="mx-auto max-w-[75rem] px-5 pt-8 pb-20 sm:px-8 lg:pt-14 lg:pb-28">
        <p className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium">
          {copy.eyebrow}
        </p>

        {/*
          Headline A/B variants (swap into `headline` in the config above):
          A) "Sell ~~TORCH~~ your own CRM." with TORCH struck through in orange:
             lead: "Sell TORCH your own CRM.", strike: "TORCH", underline: "own"
          B) Italian: "Il tuo CRM, con il tuo marchio. Noi lo configuriamo, tu incassi ogni mese."
             lead: "Il tuo CRM, con il tuo marchio.", rest: "Noi lo configuriamo, tu incassi ogni mese."
          The headline spans the full width above both columns so it stays on two lines on desktop.
        */}
        <h1
          id="hero-title"
          className="mt-5 text-[36px] leading-[1.05] font-light tracking-[-1.2px] text-balance lg:text-[48px]"
        >
          <span className="block">
            <Words text={copy.headline.lead} first={0} headline={copy.headline} />
          </span>{" "}
          <span className="block text-ink-muted">
            <Words text={copy.headline.rest} first={leadWords} headline={copy.headline} />
          </span>
        </h1>

        <div className="mt-8 grid gap-14 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16">
          <div>
            <p className="max-w-[34rem] text-[17px] leading-relaxed text-ink-soft">{copy.subheadline}</p>

            <ul className="mt-7 space-y-3">
              {copy.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] leading-snug font-medium sm:text-base">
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

            {/* Mobile: button, note, link. From sm: button and link side by side, the note under both. */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <BookingLink
                href={copy.cta.href}
                data-event="cta_click"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-torch px-6 text-base font-semibold text-white shadow-[0_1px_3px_rgba(238,95,0,0.2)] transition hover:brightness-95 active:scale-[0.98] sm:w-auto ${ring}`}
              >
                {copy.cta.label}
                <ArrowRight aria-hidden="true" className="size-[18px]" />
              </BookingLink>
              <p className="text-sm text-ink-soft sm:order-last sm:basis-full">{copy.cta.note}</p>
              <a
                href={copy.earnings.href}
                data-event="earnings_click"
                className={`inline-flex min-h-11 items-center gap-1.5 self-start rounded-md text-[15px] font-medium underline-offset-4 hover:underline sm:self-auto ${ring}`}
              >
                {copy.earnings.label}
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <div aria-hidden="true" className="flex shrink-0 -space-x-2.5">
                {AVATARS.map((tone) => (
                  <span key={tone} className={`grid size-9 place-items-center rounded-full ring-2 ring-cream ${tone}`}>
                    <UserRound className="size-4.5" />
                  </span>
                ))}
              </div>
              <div className="text-sm leading-snug">
                <p className="font-medium">{copy.trust.text}</p>
                {showCapacityLine && <p className="mt-0.5 text-ink-soft">{copy.trust.capacity}</p>}
              </div>
            </div>
          </div>

          <ClientsMockup copy={copy.visual} lang={lang} />
        </div>
      </div>
    </section>
  )
}

// The agency's own CRM: a browser window with its client list, the monthly recurring card overlapping
// the bottom-left corner and the "lead answered" card hanging off the top-right. One image for screen
// readers (`alt`), since it's an illustration with example figures.
function ClientsMockup({ copy, lang }: { copy: (typeof en)["visual"]; lang: Locale }) {
  return (
    <div
      role="img"
      aria-label={copy.alt}
      className="relative mx-auto w-full max-w-[34rem] pb-20 sm:pb-24 lg:ms-auto lg:me-0"
    >
      <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(27,22,19,0.3),0_2px_8px_rgba(27,22,19,0.05)]">
        {/* Browser bar */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
          <span className="hidden gap-1.5 sm:flex">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-line" />
            ))}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs text-ink-soft">
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{copy.address}</span>
          </span>
        </div>

        {/* App. The empty space at the bottom is where the monthly recurring card overlaps. */}
        <div className="px-4 pt-5 pb-24 sm:px-6 sm:pt-6 sm:pb-24">
          <div className="relative inline-flex">
            <span className="rounded-xl border-2 border-dashed border-line px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em]">
              {copy.logoTile}
            </span>
            {/* Sits on the tile's top edge, so the "lead answered" card never covers it on small screens */}
            <span className="absolute -top-2.5 right-2.5 rounded-full border border-line bg-white px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-ink-muted">
              {copy.logoChip}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <p className="text-sm font-semibold">{copy.panelTitle}</p>
            <span className="font-mono text-[10px] text-ink-muted">{copy.example}</span>
          </div>
          <ul className="mt-1.5 divide-y divide-line">
            {copy.clients.map((client, i) => (
              <li
                key={client.name}
                className="flex animate-row-in items-center justify-between gap-3 py-2.5 motion-reduce:animate-none sm:py-3"
                style={delay(ROWS_AT + i * ROW_STAGGER)}
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium sm:text-sm">{client.name}</p>
                  <p className="text-[11px] text-ink-muted sm:text-xs">{client.industry}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <span className="rounded-full bg-cream px-2 py-0.5 text-[11px] font-medium">{copy.live}</span>
                  <span className="text-[13px] font-medium tabular-nums sm:text-sm">{copy.price}</span>
                </div>
              </li>
            ))}
            <li
              className="animate-row-in py-2.5 text-xs text-ink-muted motion-reduce:animate-none sm:py-3"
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
        <p className="text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-ink-muted uppercase">
          {copy.mrr.label}
        </p>
        <CountUp
          value={copy.mrr.value}
          currency={copy.mrr.currency}
          lang={lang}
          className="mt-2 block font-mono text-[26px] leading-none font-medium tracking-tight sm:text-[30px]"
        />
        <div className="mt-1.5 flex items-baseline justify-between gap-2 text-ink-muted">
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
            <p className="text-xs font-semibold whitespace-nowrap sm:text-[13px]">
              {copy.lead.title} · <span className="tabular-nums">{copy.lead.time}</span>
            </p>
            <p className="text-[11px] whitespace-nowrap text-ink-muted sm:text-xs">{copy.lead.client}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
