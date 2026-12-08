/*
 * Final call to action with the booking calendar (id="book"). Every "Book a free setup call" button on
 * the page scrolls here. On cream; the calendar sits in a white card.
 */

import { BookingFrame } from "@/components/landing/booking-frame"
import { bookingUrl, whatsappUrl } from "@/content/site"
import type { Locale } from "@/i18n/config"

// ─── Edit everything here ───────────────────────────────────────────────────────────────────────
/**
 * Show the booking page inside this section. Off until crm.intelligentb2b.com allows this site to
 * frame it (today it sends frame-ancestors 'none' and X-Frame-Options: DENY, so the browser would show
 * an error). While off, the card shows the button and the WhatsApp link instead.
 */
const embedBooking = false

const en = {
  title: {
    lead: "Your next client is about to message you.", // black
    rest: "Make sure someone answers.", // grey
  },
  sub: "Book a 20-minute call. We set up your account live, and you're closing with TORCH in a week.",
  booking: {
    frameTitle: "Book a free setup call with TORCH",
    button: "Book a free setup call",
    whatsapp: "Or message us on WhatsApp",
  },
  note: "Setup included · No contracts · Cancel anytime",
}

const copies: Record<Locale, typeof en> = { en }
// ────────────────────────────────────────────────────────────────────────────────────────────────

export function BookSection({ lang }: { lang: Locale }) {
  const copy = copies[lang]

  return (
    // scroll-mt keeps the title clear of the sticky top bar when a button scrolls here
    <section id="book" aria-labelledby="book-title" className="scroll-mt-[68px] bg-cream">
      <div className="mx-auto max-w-[1080px] px-5 py-[72px] sm:px-10 lg:py-[120px]">
        <div className="fade-in-view">
          <div className="text-center">
            <h2
              id="book-title"
              className="text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-[40px] lg:text-[44px]"
            >
              <span className="block">{copy.title.lead}</span>{" "}
              <span className="block text-mute">{copy.title.rest}</span>
            </h2>
            {/* #737373 is 4.2:1 on cream, so text this size uses the darker grey */}
            <p className="mx-auto mt-5 max-w-[600px] text-lg leading-8 text-body">{copy.sub}</p>
          </div>

          <div className="mx-auto mt-10 max-w-[900px] overflow-hidden rounded-[20px] border border-line bg-white lg:mt-12">
            <BookingFrame url={bookingUrl} whatsappUrl={whatsappUrl} embed={embedBooking} copy={copy.booking} />
          </div>

          <p className="mt-6 text-center text-sm text-body">{copy.note}</p>
        </div>
      </div>
    </section>
  )
}
