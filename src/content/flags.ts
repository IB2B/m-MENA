// Switches for content that isn't ready yet. Everything here stays off until the real thing exists:
// the page never shows invented proof, prices or promises. The files and names they wait for are in
// src/content/media.ts.

/**
 * What sits under the hero headline (files: media.ts):
 * - "video": the player (video, cover image, captions), with "Watch the short video to see how." above it
 * - "screenshot": a real TORCH app screenshot in the same rounded cream frame
 * - "none": nothing, the button follows the headline
 * Never a broken box: if the chosen file isn't in /public, "video" falls back to the screenshot, and
 * "screenshot" to nothing.
 */
export const HERO_MEDIA: "video" | "screenshot" | "none" = "video"

/**
 * Real team photos in the hero trust row (media.ts → team), shown once 3+ of them are in /public.
 * Off, or too few photos: a small orange check before the line instead of faces.
 */
export const SHOW_TEAM_PHOTOS = false

/** "Presented by" line under the video (media.ts → founder). Off: the line is hidden. */
export const SHOW_FOUNDER = false

/** Proof section (testimonials + results row). Only with real agencies' words and numbers, with their OK. */
export const SHOW_PROOF = false

/**
 * 30-day money-back guarantee. True only once it's confirmed as an offer. When true, the note under
 * every main button becomes "20 minutes · No contracts · 30-day money-back guarantee", and the FAQ
 * mentions it. When false, the guarantee is not mentioned anywhere.
 */
export const MONEY_BACK_CONFIRMED = false

/** Starting monthly price in euros, e.g. 297. When set, the FAQ price answer starts with "From €297/month". */
export const PRICE_FROM: number | null = null
