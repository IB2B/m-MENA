import { track as vercelTrack } from "@vercel/analytics"

import { hasConsent } from "@/lib/consent"

// Custom events, sent to Vercel Analytics only after the visitor clicks "Allow" on the cookie bar.
// Without consent every call does nothing (nothing is queued for later either).
//
// Events:
//   video_play, video_50, video_complete   the hero video (vsl-video.tsx)
//   cta_click { location }                 any element with data-event="cta_click" data-cta="<location>"
//   whatsapp_click { location }            any element with data-event="whatsapp_click"
//   crm_click { location }                 a link to the CRM site (crm.intelligentb2b.com)
//   booking_complete                       a call booked in the #book calendar (booking-flow.tsx)
// Clicks are picked up by one listener on the page (TrackClicks in components/landing/track-clicks.tsx).

export type TrackEvent =
  | "video_play"
  | "video_50"
  | "video_complete"
  | "cta_click"
  | "whatsapp_click"
  | "crm_click"
  | "booking_complete"

export function track(event: TrackEvent, properties?: Record<string, string>) {
  if (!hasConsent()) return
  vercelTrack(event, properties)
}
