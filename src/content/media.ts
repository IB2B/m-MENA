// Files and names the page waits for. Put the files in /public at these paths, fill in the TODOs,
// then turn on the matching switch in src/content/flags.ts. Text around them (labels, roles) is in the
// language file, src/i18n/dictionaries/.

import type { Locale } from "@/i18n/config"

/**
 * Hero video (HERO_MEDIA = "video"), in the page's language. Without the MP4 in /public, the hero shows
 * the screenshot instead. Its length on the cover is in the language files (hero.video.length).
 */
export const video = {
  /** MP4, H.264 + AAC, 1080p or 720p. Loads only when the visitor presses play. Both made in Remotion. */
  src: {
    ar: "/videos/agency-vsl-ar.mp4", // 31 s, 1920×1080, Arabic text, music without a voice-over (added 2026-12-15)
    en: "/videos/agency-vsl.mp4", // 31 s, 1920×1080, English voice-over (added 2026-12-10)
  } satisfies Record<Locale, string>,
  /**
   * Cover image shown before play, 16:9 (1600×900 or larger), ideally a face. null = TORCH title card.
   * The current videos have no face, and their key frames have their text in the middle, where the play
   * button sits, so they use the title card.
   */
  poster: null as string | null,
  /**
   * Captions (WebVTT). The one matching the page language is on by default. Files not in /public are
   * skipped. e.g. { src: "/videos/agency-vsl.en.vtt", lang: "en", label: "English" }
   */
  captions: [] as { src: string; lang: Locale; label: string }[], // TODO: add the .vtt file(s)
}

/**
 * Hero screenshot (HERO_MEDIA = "screenshot"): a real TORCH app view, in the page's language.
 * width/height are the file's pixel size (they reserve the space, so nothing jumps while it loads).
 * Contact names in these are blurred. The descriptions for screen readers are in the language files
 * (hero.screenshotAlt).
 */
export const screenshot = {
  ar: { src: "/screenshots/torch-inbox-en.webp", width: 1470, height: 827 }, // TODO: Arabic UI
  en: { src: "/screenshots/torch-inbox-en.webp", width: 1470, height: 827 }, // Team inbox, English UI
}

/**
 * Faces in the hero trust row, 3 or 4 (switch: SHOW_TEAM_PHOTOS), first name shown on hover or tap.
 * Square photos, at least 96×96, in public/team/. Until 3 of them exist, the row shows an orange check.
 */
export const team: { firstName: string; photo: string }[] = [
  { firstName: "TODO", photo: "/team/TODO-1.jpg" },
  { firstName: "TODO", photo: "/team/TODO-2.jpg" },
  { firstName: "TODO", photo: "/team/TODO-3.jpg" },
]

/** The person presenting the video (switch: SHOW_FOUNDER). The role is translated in the language files. */
export const founder = {
  name: "TODO", // full name, e.g. "Mario Rossi"
  photo: "/team/TODO-founder.jpg", // square, at least 96×96
}

/** True when a value still holds a TODO placeholder (those are never shown, even with a switch on). */
export const isTodo = (value: string) => /TODO/i.test(value)
