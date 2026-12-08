/*
 * TORCH for marketing and sales agencies: top bar and hero. Layout and theme follow the MaxMed site
 * (maxmed-v1: white page, hairline frame, Geist, pill buttons), with TORCH orange where MaxMed uses
 * blue. Hero, top to bottom: big centered title, short paragraph, two buttons, video.
 */

import Image from "next/image"
import Link from "next/link"
import { Fragment } from "react"
import { ArrowDown, ArrowRight, Play } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Divider, Frame } from "@/components/landing/frame"
import { localizeHref, type Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
// One block per language. Only English is published; for Italian, add an `it` block typed
// `typeof en` and list it in `copies` (and in src/i18n/config.ts).
const en = {
  brand: { name: "TORCH", by: "by Intelligent B2B", homeLabel: "TORCH by Intelligent B2B, home" },
  navCta: "Book a call", // top bar, same booking link as the main button
  headline: {
    lead: "Sell your own CRM.", // first line, black
    rest: "We build it, you keep the monthly fee.", // second line, grey
    underline: "own", // word(s) that get the orange underline
    strike: null as string | null, // word(s) struck through in orange (variant A below)
  },
  subheadline:
    "Give every client a WhatsApp CRM with your logo and your domain. Our team sets up each account in a week. You set the price, keep the margin, and your clients stop losing the leads you bring them.",
  cta: {
    label: "Book a partner call",
    // The page's utm_* parameters are added to this link (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
  },
  earnings: { label: "See how much you'd earn", href: "#earnings" },
  video: {
    label: "Watch the walkthrough",
    placeholder: "[Video: send the YouTube link or MP4 file]",
  },
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

// Headline animation (ms): words fade in one after another, then the underline draws in. Plays once;
// with reduced motion everything is shown as is (motion-reduce:animate-none).
const WORD_STAGGER = 45
const UNDERLINE_AT = 520

const delay = (ms: number) => ({ animationDelay: `${ms}ms` })
const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
const pill = `inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors ${ring}`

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
        <Frame className="px-5 pt-16 pb-16 text-center sm:px-10 sm:pt-24 sm:pb-20">
          {/*
            Headline A/B variants (swap into `headline` in the config above):
            A) "Sell ~~TORCH~~ your own CRM." with TORCH struck through in orange:
               lead: "Sell TORCH your own CRM.", strike: "TORCH", underline: "own"
            B) Italian: "Il tuo CRM, con il tuo marchio. Noi lo configuriamo, tu incassi ogni mese."
               lead: "Il tuo CRM, con il tuo marchio.", rest: "Noi lo configuriamo, tu incassi ogni mese."
            Sizes as on MaxMed, except 58px instead of 64px on desktop, so the second line stays on one
            line from 1024px wide.
          */}
          <h1
            id="hero-title"
            className="text-[40px] leading-[1.08] font-semibold tracking-[-0.05em] text-balance text-ink sm:text-[56px] lg:text-[58px]"
          >
            <span className="block">
              <Words text={copy.headline.lead} first={0} headline={copy.headline} />
            </span>{" "}
            <span className="block text-mute">
              <Words text={copy.headline.rest} first={leadWords} headline={copy.headline} />
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-[600px] text-lg leading-8 tracking-normal text-body">{copy.subheadline}</p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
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
        </Frame>

        <Divider />
        <Frame>
          {/* Video slot (MaxMed player look). Replace with the player once the video arrives. */}
          <div className="relative grid aspect-video w-full place-items-center overflow-hidden bg-hairline-soft">
            <span
              aria-hidden="true"
              className="flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 text-base font-medium text-ink shadow-sm"
            >
              <span className="grid size-10 place-items-center rounded-full bg-ink text-white">
                <Play className="size-4 translate-x-px fill-current" />
              </span>
              {copy.video.label}
            </span>
            <span className="absolute inset-x-4 bottom-4 text-center font-mono text-xs text-body">
              {copy.video.placeholder}
            </span>
          </div>
        </Frame>
        <Divider />
      </section>
    </>
  )
}
