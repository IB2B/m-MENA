"use client"

import { useEffect, useRef, type ComponentProps } from "react"

// Holds the CSS entrance animations inside it until it scrolls into view, so they play when someone
// can see them. Without JavaScript, or when it's already on screen at load, they just play on load.
// With reduced motion there are no animations to hold (motion-reduce:animate-none).
export function PlayWhenVisible(props: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return

    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight * 0.85 && box.bottom > 0) return

    // Only the ones still running: play() on a finished animation would start it over.
    const held = el.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running")
    if (!held.length) return
    held.forEach((animation) => animation.pause())

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        held.forEach((animation) => animation.play())
        observer.disconnect()
      },
      { threshold: 0.35 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      held.forEach((animation) => animation.playState === "paused" && animation.play())
    }
  }, [])

  return <div ref={ref} {...props} />
}
