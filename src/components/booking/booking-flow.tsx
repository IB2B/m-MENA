"use client"

import { lazy, Suspense, useEffect, useRef, useState } from "react"

import { BookingSkeleton } from "@/components/booking/booking-skeleton"
import type { BookingDict } from "@/i18n/dictionaries/en"
import type { BookingLang } from "@/lib/booking"

// The booking calendar in #book, loaded lazily so it costs nothing on first load: until #book is within
// NEAR of the screen, only a skeleton shows. Then the calendar's code (booking-steps.tsx and its form)
// is downloaded and the free times are fetched; the skeleton stays until both have arrived. Arriving
// with #book in the address, or clicking any "Book" button, brings it near at once.

const NEAR = "800px 0px"

// Only rendered in the browser (`near` starts false and turns true in an observer callback).
const BookingSteps = lazy(() => import("@/components/booking/booking-steps"))

export function BookingFlow({ t, lang }: { t: BookingDict; lang: BookingLang }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        setNear(true)
      },
      { rootMargin: NEAR },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      {near ? (
        <Suspense fallback={<BookingSkeleton t={t} />}>
          <BookingSteps t={t} lang={lang} />
        </Suspense>
      ) : (
        <BookingSkeleton t={t} />
      )}
    </div>
  )
}
