"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

// Phones only: an orange "Book a free setup call" bar fixed to the bottom, shown once the hero video has
// scrolled off the top, hidden again when the #book section comes into view (and below it), and while
// the cookie bar is open (<html data-consent-open>).
export function StickyCta({ label, href }: { label: string; href: string }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const video = document.querySelector("[data-hero-video]")
    const book = document.getElementById("book")
    if (!video || !book) return

    let frame = 0
    const update = () => {
      frame = 0
      const pastVideo = video.getBoundingClientRect().bottom < 0
      const beforeBook = book.getBoundingClientRect().top > window.innerHeight
      setShow(pastVideo && beforeBook)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden [[data-consent-open]_&]:hidden">
      <a
        href={href}
        data-event="cta_click"
        data-cta="sticky"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-torch text-base font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </a>
    </div>
  )
}
