"use client"

import { useEffect } from "react"

import { track, type TrackEvent } from "@/lib/track"

// One click listener for the whole page: any link or button with data-event="cta_click",
// "whatsapp_click" or "crm_click" sends that event, with data-cta as its location ("hero", "nav", "how",
// "inside", "sticky", "book"…). track() only sends after cookie consent.
const CLICK_EVENTS = new Set<TrackEvent>(["cta_click", "whatsapp_click", "crm_click"])

export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-event]")
      const event = el?.dataset.event as TrackEvent | undefined
      if (!el || !event || !CLICK_EVENTS.has(event)) return
      track(event, { location: el.dataset.cta ?? "unknown" })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
