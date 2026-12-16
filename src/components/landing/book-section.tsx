/*
 * Final call to action with the booking calendar (id="book"). Every "Book a free setup call" button on
 * the page scrolls here. On cream; the calendar sits in a white card and books on the same GoHighLevel
 * calendar as crm.intelligentb2b.com/book (that page can't be framed: it sends X-Frame-Options: DENY),
 * through this site's own /api/booking routes. See components/booking/ and .env.example.
 * The WhatsApp link under the card is always there, as the fallback.
 *
 * Text: src/i18n/dictionaries/ (book, and booking for the calendar itself).
 */

import { MessageCircle } from "lucide-react"

import { BookingFlow } from "@/components/booking/booking-flow"
import { BookingLink } from "@/components/landing/booking-link"
import { CheckRow, outlinePill } from "@/components/landing/trial-cta"
import { MONEY_BACK_CONFIRMED } from "@/content/flags"
import { whatsappUrl } from "@/content/site"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n"

export function BookSection({ lang, t }: { lang: Locale; t: Dictionary }) {
  const copy = t.book

  return (
    // scroll-mt keeps the title clear of the sticky top bar when a button scrolls here
    <section id="book" aria-labelledby="book-title" className="scroll-mt-[68px] bg-cream">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[104px]">
        <div className="fade-in-view">
          <div className="text-center">
            <h2
              id="book-title"
              className="text-[32px] leading-[1.1] font-light tracking-[-0.04em] text-balance text-ink sm:text-[40px] lg:text-[44px] rtl:leading-[1.35]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              {/* Orange on cream needs the deeper tone */}
              <span className={`block ${t.trial ? "text-torch-deep" : "text-mute"}`}>{copy.title.rest}</span>
            </h2>
            {/* #737373 is 4.2:1 on cream, so text this size uses the darker grey */}
            <p className={`mx-auto mt-5 max-w-[600px] text-lg leading-8 text-body${t.trial ? " text-balance" : ""}`}>{copy.sub}</p>
          </div>

          {/* Spans the whole column on phones; grows with its content (no inner scrollbar). */}
          <div className="mx-auto mt-10 w-full max-w-[900px] rounded-[20px] border border-line bg-white p-4 sm:p-8 lg:mt-12">
            {t.trial && (
              <h3 className="mb-6 text-center text-xl leading-snug font-medium tracking-[-0.01em] text-ink sm:mb-8 sm:text-2xl">
                {t.trial.book.formTitle}
              </h3>
            )}
            <BookingFlow t={t.booking} lang={lang} />
          </div>

          {t.trial && (
            <p className="mt-8 flex flex-col items-center justify-center gap-3 text-base text-body sm:flex-row sm:gap-4">
              {t.trial.book.talkFirst}
              <BookingLink
                href={t.trial.call.href}
                target="_blank"
                rel="noopener"
                data-event="cta_click"
                data-cta="book_call"
                className={outlinePill}
              >
                {t.trial.book.talkLink}
                <span className="sr-only"> {t.booking.newTab}</span>
              </BookingLink>
            </p>
          )}

          <p className={t.trial ? "mt-3 text-center" : "mt-6 text-center"}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener"
              data-event="whatsapp_click"
              data-cta="book"
              className={`inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-medium text-ink underline underline-offset-4 outline-none hover:text-body focus-visible:ring-2 focus-visible:ring-ink${t.trial ? " max-sm:min-h-12 max-sm:w-full max-sm:justify-center" : ""}`}
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              {copy.whatsapp}
              <span className="sr-only"> {t.booking.newTab}</span>
            </a>
          </p>
          {t.trial ? (
            <CheckRow items={t.trial.book.checks} className="mt-3" />
          ) : (
            <p className="mt-2 text-center text-sm text-body">{MONEY_BACK_CONFIRMED ? t.cta.moneyBackNote : copy.note}</p>
          )}
        </div>
      </div>
    </section>
  )
}
