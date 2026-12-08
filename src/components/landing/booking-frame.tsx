"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { ArrowRight, MessageCircle } from "lucide-react"

import { BookingLink } from "@/components/landing/booking-link"
import { withUtm } from "@/lib/utm"

// The booking calendar inside the #book section: the TORCH booking page in an iframe, with the page's
// utm_* parameters added. It loads lazily (only near the screen). When the embed is off, or the page
// doesn't load within LOAD_TIMEOUT, it shows the fallback: a button to the booking page in a new tab and
// a WhatsApp link (which is also what shows without JavaScript while the embed is off).
//
// A browser can't tell us when a site refuses to be framed (it still reports "loaded"), so the embed
// stays off (embed={false}) until the booking page allows agency.intelligentb2b.com to frame it.

const LOAD_TIMEOUT = 12000
const noSubscribe = () => () => {} // the page URL doesn't change while it's open

export type BookingCopy = {
  frameTitle: string
  button: string
  whatsapp: string
}

export function BookingFrame({
  url,
  whatsappUrl,
  embed,
  copy,
}: {
  url: string
  whatsappUrl: string
  embed: boolean
  copy: BookingCopy
}) {
  // The URL with the page's utm_* parameters; null on the server, so the iframe only exists in the browser
  const src = useSyncExternalStore(
    noSubscribe,
    () => (embed ? withUtm(url, window.location.search, window.location.href) : null),
    () => null,
  )
  const [failed, setFailed] = useState(false)
  const loaded = useRef(false)

  // Starts counting once the iframe exists; a load that never comes means the fallback.
  useEffect(() => {
    if (!src) return
    const timer = window.setTimeout(() => !loaded.current && setFailed(true), LOAD_TIMEOUT)
    return () => window.clearTimeout(timer)
  }, [src])

  if (failed || !embed) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 px-6 py-14 text-center">
        <BookingLink
          href={url}
          target="_blank"
          rel="noopener"
          data-event="cta_click"
          data-cta="book-fallback"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-torch px-7 text-base font-medium text-white transition-colors outline-none hover:bg-torch-hover focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:w-auto"
        >
          {copy.button}
          <ArrowRight aria-hidden="true" className="size-4" />
        </BookingLink>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener"
          data-event="whatsapp_click"
          className="inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-medium text-ink underline underline-offset-4 outline-none hover:text-body focus-visible:ring-2 focus-visible:ring-ink"
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          {copy.whatsapp}
        </a>
      </div>
    )
  }

  return (
    <div className="relative min-h-[700px]">
      {src && (
        <iframe
          src={src}
          title={copy.frameTitle}
          loading="lazy"
          onLoad={() => (loaded.current = true)}
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  )
}
