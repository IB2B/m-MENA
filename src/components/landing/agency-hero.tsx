/*
 * TORCH for marketing and sales agencies: top bar and hero, as a VSL (video sales letter). Layout and
 * theme follow the MaxMed site (maxmed-v1: white page, hairline frame, Geist, pill buttons), with TORCH
 * orange where MaxMed uses blue. Hero, centered, top to bottom: eyebrow, two-tone title, one line,
 * the video, the booking button, call note, trust row. The only motion is one fade-in on load.
 */

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, UserRound } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import { VslVideo } from "@/components/landing/vsl-video"
import { localizeHref, type Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
// One block per language. Only English is published; for Italian, add an `it` block typed
// `typeof en` and list it in `copies` (and in src/i18n/config.ts).
const en = {
  brand: { name: "TORCH", by: "by Intelligent B2B", homeLabel: "TORCH by Intelligent B2B, home" },
  navCta: "Book a call", // top bar, same booking link as the main button
  eyebrow: "For marketing and sales agencies",
  headline: {
    lead: "You fill your clients' calendars.", // first line, black
    rest: "Now fill your own.", // second line, grey
    underline: "own", // one word that gets the orange underline ("" for none), on either line
  },
  intro: "Watch the short video to see how.",
  video: {
    // MP4 in public/videos/. To use YouTube instead, put the video ID in youtubeId (it wins over src).
    src: "/videos/agency-vsl.mp4",
    poster: null as string | null, // e.g. "/videos/agency-vsl-poster.jpg"; null = the CSS card below
    youtubeId: null as string | null, // e.g. "dQw4w9WgXcQ"
    playLabel: "Play the video: how agencies sign more clients with TORCH",
    posterTitle: "How agencies sign more clients with TORCH",
    brand: "TORCH",
  },
  cta: {
    label: "Book a free setup call",
    // The page's utm_* parameters are added to this link (booking-link.tsx).
    href: "https://crm.intelligentb2b.com/en/book?plan=agency&source=agency-landing",
    note: "20 minutes. We set up your account live on the call. No contracts.",
  },
  trust: "Set up by a real team, not a ticket queue.",
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

/** Neutral avatar placeholders of the trust row (no photos of people). */
const AVATARS = ["border border-line bg-white text-mute", "bg-hairline-soft text-mute", "bg-hairline text-body", "bg-ink text-white"]

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"

/** One title line, with its underlined word if it has one (static orange line under the letters). */
function Lead({ text, underline }: { text: string; underline: string }) {
  return text.split(" ").map((word, i) => {
    // "own." → "own" + ".", so the line runs under the letters only
    const bare = word.replace(/[^\p{L}\p{N}']+$/u, "")
    return (
      <span key={i}>
        {i > 0 && " "}
        {underline && bare === underline ? (
          <>
            <span className="relative inline-block">
              {bare}
              <span
                aria-hidden="true"
                className="absolute inset-x-[0.04em] bottom-[0.02em] h-[3px] rounded-full bg-torch sm:h-1"
              />
            </span>
            {word.slice(bare.length)}
          </>
        ) : (
          word
        )}
      </span>
    )
  })
}

export function AgencyHero({ lang }: { lang: Locale }) {
  const copy = copies[lang]

  return (
    <>
      {/* Top bar (MaxMed navbar): TORCH mark left, orange pill right */}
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
        {/* One fade-in for the whole hero; none with reduced motion. */}
        <Frame className="px-5 pt-12 pb-16 text-center sm:px-10 sm:pt-16 sm:pb-20">
          <div className="animate-fade-in motion-reduce:animate-none">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-body uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {copy.eyebrow}
            </p>

            {/*
              Headline A/B variants (swap into `headline` in the config above):
              A) lead: "Sign more clients from the leads you already get.", rest: "Without chasing anyone."
              B) lead: "Stop losing clients in your DMs.", rest: "Every lead answered, followed up, booked."
              The title may run wider than the 880px column so each line stays on one line on desktop:
              48px, 52px from 1280px wide.
            */}
            <h1
              id="hero-title"
              className="mt-5 text-[40px] leading-[1.08] font-semibold tracking-[-0.05em] text-balance text-ink sm:text-[48px] xl:text-[52px]"
            >
              <span className="block">
                <Lead text={copy.headline.lead} underline={copy.headline.underline} />
              </span>{" "}
              <span className="block text-mute">
                <Lead text={copy.headline.rest} underline={copy.headline.underline} />
              </span>
            </h1>

            <p className="mt-5 text-lg text-mute">{copy.intro}</p>

            <div className="mx-auto mt-8 max-w-[880px]">
              <VslVideo video={copy.video} />

              <BookingLink
                href={copy.cta.href}
                data-event="cta_click"
                className={`mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-torch px-7 text-base font-medium text-white transition-colors hover:bg-torch-hover sm:w-auto ${ring}`}
              >
                {copy.cta.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </BookingLink>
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
            </div>
          </div>
        </Frame>
      </section>
    </>
  )
}
