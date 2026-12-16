/*
 * TORCH for marketing and sales agencies: top bar and hero. White page, Geist, pill buttons, TORCH
 * orange as the one accent. Hero, centered, top to bottom: eyebrow, two-tone title (light 300), subline, the hero
 * media (HERO_MEDIA: video with its presenter line, or an app screenshot, or nothing), the booking button
 * with the CRM link beside it, call note, team photos (once they exist). The only motion is one fade-in on load.
 *
 * Text: src/i18n/dictionaries/ (header, hero, cta). Video, screenshot, team photos and presenter:
 * src/content/media.ts, chosen by the switches in src/content/flags.ts (see src/content/hero-media.ts).
 */

import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { MONEY_BACK_CONFIRMED, SHOW_FOUNDER } from "@/content/flags"
import { founderPhotoExists, heroMedia, teamPhotos } from "@/content/hero-media"
import { founder, isTodo } from "@/content/media"
import { BookingLink } from "@/components/landing/booking-link"
import { Frame } from "@/components/landing/frame"
import { LanguageMenu } from "@/components/landing/language-menu"
import { CheckRow, outlinePill } from "@/components/landing/trial-cta"
import { VslVideo } from "@/components/landing/vsl-video"
import { fmt, localizeHref, type Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n"

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"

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

export function AgencyHero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const hero = t.hero
  const media = heroMedia(lang)
  const photos = teamPhotos()
  const showFounder =
    media.kind === "video" &&
    SHOW_FOUNDER &&
    ![founder.name, founder.photo, hero.founder.role].some(isTodo) &&
    founderPhotoExists(founder.photo)

  return (
    <>
      {/* English only: the trial offer in a thin light bar, one link as wide as the page. Scrolls away. */}
      {t.trial && (
        <a
          href="#book"
          data-event="cta_click"
          data-cta="topbar"
          className="group flex min-h-12 flex-wrap items-center justify-center gap-x-3 bg-cream px-5 py-2 text-center text-[13px] leading-5 text-body outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-inset sm:min-h-10"
        >
          <span>
            {t.trial.topBar.text} <bdi lang="ar">{t.trial.topBar.arabic}</bdi>
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-ink underline underline-offset-4 group-hover:text-body">
            {t.trial.topBar.link}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
        </a>
      )}

      {/* Top bar: TORCH mark; then the CRM link (from tablets up), language menu and orange pill */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/90 backdrop-blur-md">
        <div className={`mx-auto flex h-[68px] max-w-[1080px] items-center justify-between gap-3 px-5 sm:px-10${t.trial ? " max-[389px]:px-3" : ""}`}>
          <a
            href={localizeHref(lang, "/")}
            aria-label={t.header.brand.homeLabel}
            className={`flex min-h-11 items-center gap-2 rounded-md ${ring}`}
          >
            <span className="grid size-7 place-items-center rounded-md border border-hairline bg-white">
              <Image src="/brand/torch-mark.png" alt="" width={20} height={20} priority className="size-5" />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.03em] text-ink">{t.header.brand.name}</span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-hairline sm:block" />
            <span className="hidden text-sm text-mute sm:block">{t.header.brand.by}</span>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <BookingLink
              href={t.crm.href}
              target="_blank"
              rel="noopener"
              data-event="crm_click"
              data-cta="nav"
              className={`hidden min-h-11 items-center gap-1 rounded-md px-2 text-sm font-medium text-ink underline-offset-4 hover:underline md:inline-flex ${ring}`}
            >
              {t.crm.label}
              <ArrowUpRight aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
              <span className="sr-only"> {t.booking.newTab}</span>
            </BookingLink>
            <LanguageMenu lang={lang} label={t.header.language} />
            {/* 36px tall; the ::after strip makes the tap area 44px. */}
            <a
              href="#book"
              data-event="cta_click"
              data-cta="nav"
              className={`relative inline-flex h-9 items-center rounded-full bg-torch px-4 text-sm font-medium whitespace-nowrap text-white transition-colors after:absolute after:inset-x-0 after:-inset-y-1 hover:bg-torch-hover ${ring}${t.trial ? " max-sm:after:-inset-y-1.5 max-[389px]:px-3 max-[389px]:text-[13px]" : ""}`}
            >
              {t.header.navCta}
              {t.trial && <ArrowRight aria-hidden="true" className="ms-1.5 hidden size-3.5 sm:block" />}
            </a>
          </div>
        </div>
      </header>

      <section aria-labelledby="hero-title">
        {/* One soft entrance for the whole hero (starts visible, see hero-in in globals.css); none with reduced motion. */}
        <Frame className="px-5 pt-12 pb-16 text-center sm:px-10 sm:pt-16 sm:pb-20">
          <div className="animate-hero-in motion-reduce:animate-none">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-body">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-torch" />
              {hero.eyebrow}
            </p>

            {/*
              Headline A/B variants (swap into hero.headline in the language files):
              A) reputation: lead: "Your name brings the enquiries.", rest: "TORCH makes sure every one is answered.", underline: "every"
              B) hospitality: lead: "Every client is your guest.", rest: "And a guest is never kept waiting.", underline: "never"
              Light (300) like every heading on the page. The title may run wider than the 880px column so
              each line stays on one line on desktop: 48px, 56px from 1280px wide, where it also uses the
              frame's side padding (xl:-mx-10, the full 1080px) for the longer first line.
            */}
            <h1
              id="hero-title"
              className="mt-5 text-[40px] leading-[1.08] font-light tracking-[-0.04em] text-balance text-ink sm:text-[48px] xl:-mx-10 xl:text-[56px] rtl:text-[34px] rtl:leading-[1.35] rtl:sm:text-[46px] rtl:xl:text-[54px]"
            >
              <span className="block">
                <Lead text={hero.headline.lead} underline={hero.headline.underline} />
              </span>{" "}
              <span className={`block ${t.trial ? "text-torch" : "text-mute"}`}>
                <Lead text={hero.headline.rest} underline={hero.headline.underline} />
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-[640px] text-lg leading-8 text-balance text-mute">{hero.sub}</p>

            <div className="mx-auto mt-8 max-w-[880px]">
              {media.kind === "screenshot" && (
                // The same rounded cream frame as the video, with the app view inside it. width/height
                // reserve its space, so the button below doesn't move while the image loads.
                <div className="rounded-[20px] border border-line bg-cream p-2 sm:p-3">
                  <Image
                    src={media.image.src}
                    alt={hero.screenshotAlt}
                    width={media.image.width}
                    height={media.image.height}
                    priority
                    fetchPriority="high"
                    sizes="(min-width: 920px) 856px, calc(100vw - 56px)"
                    className="h-auto w-full rounded-[12px] border border-line bg-white"
                  />
                </div>
              )}
              {media.kind === "video" && (
                <>
                  <VslVideo copy={hero.video} media={media.video} lang={lang} />
                  {showFounder && (
                    <p className="mt-4 flex items-center justify-center gap-2.5 text-sm text-body">
                      <Image src={founder.photo} alt="" width={56} height={56} className="size-7 rounded-full object-cover" />
                      {fmt(hero.founder.line, { name: founder.name, role: hero.founder.role })}
                    </p>
                  )}
                </>
              )}

              {/* data-sticky-after: the mobile sticky button shows once this has scrolled away */}
              <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
                <a
                  href="#book"
                  data-event="cta_click"
                  data-cta="hero"
                  data-sticky-after
                  className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-torch px-7 text-base font-medium text-white transition-colors hover:bg-torch-hover sm:w-auto ${ring}`}
                >
                  {t.cta.label}
                  <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                </a>
                {t.trial ? (
                  <BookingLink
                    href={t.trial.call.href}
                    target="_blank"
                    rel="noopener"
                    data-event="cta_click"
                    data-cta="hero_call"
                    className={outlinePill}
                  >
                    {t.trial.call.label}
                    <span className="sr-only"> {t.booking.newTab}</span>
                  </BookingLink>
                ) : (
                  <BookingLink
                    href={t.crm.href}
                    target="_blank"
                    rel="noopener"
                    data-event="crm_click"
                    data-cta="hero"
                    className={`inline-flex min-h-12 items-center gap-1.5 rounded-full px-4 text-base font-medium text-ink underline underline-offset-4 hover:text-body ${ring}`}
                  >
                    {t.crm.label}
                    <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                    <span className="sr-only"> {t.booking.newTab}</span>
                  </BookingLink>
                )}
              </div>
              {t.trial ? (
                <CheckRow items={t.trial.heroChecks} className="mt-5" />
              ) : (
                <p className="mx-auto mt-4 max-w-[640px] text-sm leading-relaxed text-body">
                  {MONEY_BACK_CONFIRMED ? t.cta.moneyBackNote : hero.note}
                </p>
              )}

              {/* Shown only once there are real photos (never stand-in faces) */}
              {photos.length > 0 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  {/* Faces with first names on hover, keyboard focus or tap */}
                  <ul aria-label={hero.teamLabel} className="flex shrink-0 -space-x-2">
                    {photos.map((person) => (
                      <li
                        key={person.photo}
                        tabIndex={0}
                        className="group relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"
                      >
                        <Image
                          src={person.photo}
                          alt={person.firstName}
                          width={64}
                          height={64}
                          className="size-8 rounded-full object-cover ring-2 ring-white"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-md bg-ink px-2 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none"
                        >
                          {person.firstName}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-start text-sm leading-snug font-medium text-ink">{hero.trust}</p>
                </div>
              )}
            </div>
          </div>
        </Frame>
      </section>
    </>
  )
}
