"use client"

import { useEffect, useRef } from "react"

import { formatNumber, type Locale } from "@/i18n/config"

// A number that counts up from 0 once, the first time it scrolls into view. The server renders the
// final number, so it's right without JavaScript and with prefers-reduced-motion (no counting then).
// Always aria-hidden: the page gives screen readers the stat as one sentence instead (stats-section.tsx).

const DURATION = 1200 // ms

// Every frame is written the page language's way ("2,900").
export function CountUp({ value, suffix = "", locale }: { value: number; suffix?: string; locale: Locale }) {
  const digits = useRef<HTMLSpanElement>(null)
  const final = formatNumber(locale, value)

  useEffect(() => {
    const el = digits.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Already on screen when the page loads (e.g. a reload halfway down): leave the final number.
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight && box.bottom > 0) return

    el.textContent = formatNumber(locale, 0)
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1)
          const eased = 1 - Math.pow(1 - t, 3) // ease-out: fast start, gentle landing
          el.textContent = formatNumber(locale, Math.round(value * eased))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = final
    }
  }, [value, locale, final])

  return (
    <span aria-hidden="true">
      <span ref={digits}>{final}</span>
      {suffix}
    </span>
  )
}
