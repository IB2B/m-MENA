// Decides what the hero shows, from the switches in flags.ts and the files that really are in /public.
// Server-only (reads the disk). Runs when the page is built, so a file added later needs a new build
// (in `npm run dev`, a reload is enough).

import { existsSync } from "node:fs"
import { join } from "node:path"

import { HERO_MEDIA, SHOW_TEAM_PHOTOS } from "@/content/flags"
import { isTodo, screenshot, team, video } from "@/content/media"
import type { Locale } from "@/i18n/config"
import type { VideoMedia } from "@/components/landing/vsl-video"

/** True when "/videos/x.mp4" is a real file in /public (and not a TODO placeholder). */
function inPublic(src: string | null | undefined): src is string {
  if (!src || isTodo(src)) return false
  return existsSync(join(process.cwd(), "public", src.split("?")[0]))
}

export type HeroMedia =
  | { kind: "video"; video: VideoMedia }
  | { kind: "screenshot"; image: { src: string; width: number; height: number } }
  | { kind: "none" }

/** HERO_MEDIA, falling back video → screenshot → none when a file is missing. */
export function heroMedia(lang: Locale): HeroMedia {
  const src = video.src[lang]
  if (HERO_MEDIA === "video" && inPublic(src)) {
    return {
      kind: "video",
      video: {
        src,
        // A missing cover or captions file would be a 404: leave it out instead.
        poster: inPublic(video.poster) ? video.poster : null,
        captions: video.captions.filter((c) => inPublic(c.src)),
      },
    }
  }
  const image = screenshot[lang]
  if (HERO_MEDIA !== "none" && inPublic(image.src)) return { kind: "screenshot", image }
  return { kind: "none" }
}

/** The team faces to show: all of them once SHOW_TEAM_PHOTOS is on and 3+ real photos exist; else none. */
export function teamPhotos(): typeof team {
  if (!SHOW_TEAM_PHOTOS) return []
  const real = team.filter((p) => !isTodo(p.firstName) && inPublic(p.photo))
  return real.length >= 3 ? real : []
}

/** True when the founder's photo is in /public (the name and role are checked by the hero). */
export const founderPhotoExists = (photo: string) => inPublic(photo)
