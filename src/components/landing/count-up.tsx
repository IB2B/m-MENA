"use client"

import { useEffect, useRef } from "react"

import type { Locale } from "@/i18n/config"

// An amount that counts up from 0 once, starting when the card around it (the nearest
// [data-count-host] element) starts its entrance, even if that entrance is held until the card scrolls
// into view (play-when-visible.tsx). The page is rendered with the final amount, so it just stays put
// without JavaScript, with reduced motion (the card has no entrance then), or when the card is already
// in by the time this runs (so it never jumps back to 0 in front of the visitor).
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
    const host = el?.closest<HTMLElement>("[data-count-host]")
    const entrance = host?.getAnimations()[0]
    if (!el || !host || !entrance) return
    if (Number(entrance.currentTime ?? 0) >= Number(entrance.effect?.getTiming().delay ?? 0)) return

    const formatter = new Intl.NumberFormat(lang, { style: "currency", currency, maximumFractionDigits: 0 })
    const show = (n: number) => (el.textContent = formatter.format(n))
    let frame = 0

    const onStart = (event: AnimationEvent) => {
      if (event.target !== host) return // the chart bars inside the card have their own animations
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / duration, 0), 1)
        show(Math.round(value * (1 - (1 - t) ** 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    // The entrance can be dropped before it starts (reduced motion switched on): show the amount.
    const onCancel = (event: AnimationEvent) => event.target === host && show(value)

    show(0)
    host.addEventListener("animationstart", onStart)
    host.addEventListener("animationcancel", onCancel)

    return () => {
      host.removeEventListener("animationstart", onStart)
      host.removeEventListener("animationcancel", onCancel)
      cancelAnimationFrame(frame)
      show(value)
    }
  }, [value, currency, lang, duration])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
