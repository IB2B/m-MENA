"use client"

import { useEffect, useRef } from "react"

import type { Locale } from "@/i18n/config"

// An amount that counts up from 0 once, timed with the entrance of the card around it (the nearest
// [data-count-host] element). The page is rendered with the final amount, so it just stays put without
// JavaScript, with reduced motion (the card has no entrance then), or when the card is already on
// screen by the time this runs (so it never jumps back to 0 in front of the visitor).
export function CountUp({
  value,
  currency,
  lang,
  duration = 1200,
  className,
}: {
  value: number
  currency: string
  lang: Locale
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const format = (n: number) =>
    new Intl.NumberFormat(lang, { style: "currency", currency, maximumFractionDigits: 0 }).format(n)

  useEffect(() => {
    const el = ref.current
    const entrance = el?.closest<HTMLElement>("[data-count-host]")?.getAnimations()[0]
    if (!el || !entrance) return

    const wait = Number(entrance.effect?.getTiming().delay ?? 0) - Number(entrance.currentTime ?? 0)
    if (wait <= 0) return

    const formatter = new Intl.NumberFormat(lang, { style: "currency", currency, maximumFractionDigits: 0 })
    const start = performance.now() + wait
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1)
      el.textContent = formatter.format(Math.round(value * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    el.textContent = formatter.format(0)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      el.textContent = formatter.format(value)
    }
  }, [value, currency, lang, duration])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
