"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"

// The hero's sales video, 16:9. Two sources, set in the hero config:
// - an MP4 file in /public (`src`): a <video> with controls that loads nothing until played
//   (preload="none"); the big play button over the poster starts it.
// - a YouTube ID (`youtubeId`, wins over `src`): a click-to-load facade. Only the thumbnail shows until
//   the click, then the youtube-nocookie player loads, so the page stays fast.
// Nothing plays with sound until the visitor clicks. Without a poster image, the poster is a plain
// CSS card (TORCH logo and a title).
export type VideoCopy = {
  src: string
  poster: string | null // image in /public, e.g. "/videos/agency-vsl-poster.jpg"; null = CSS card
  youtubeId: string | null
  playLabel: string // button label for screen readers
  posterTitle: string // on the CSS card
  brand: string
}

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"

export function VslVideo({ video }: { video: VideoCopy }) {
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)

  const start = () => {
    setStarted(true)
    if (video.youtubeId) return
    ref.current?.play().catch(() => setStarted(false)) // file missing or blocked: show the poster again
  }

  const youtubeThumb = video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg` : null

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[20px] border border-line bg-cream">
      {video.youtubeId ? (
        started && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.playLabel}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        )
      ) : (
        <video
          ref={ref}
          src={video.src}
          poster={video.poster ?? undefined}
          controls={started}
          playsInline
          preload="none"
          className="absolute inset-0 size-full bg-black object-cover"
        />
      )}

      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={video.playLabel}
          className={`group absolute inset-0 grid place-items-center ${youtubeThumb || video.poster ? "" : "bg-cream"} ${ring}`}
        >
          {/* Poster: YouTube thumbnail, the poster image, or the CSS card */}
          {youtubeThumb ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, loaded once
            <img src={youtubeThumb} alt="" className="absolute inset-0 size-full object-cover" />
          ) : video.poster ? (
            <Image src={video.poster} alt="" fill sizes="(min-width: 1024px) 880px, 100vw" className="object-cover" />
          ) : null}
          <span className="relative flex flex-col items-center gap-3 px-6 text-center sm:gap-5">
            {!youtubeThumb && !video.poster && (
              <>
                <span className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-lg border border-line bg-white sm:size-8">
                    <Image src="/brand/torch-mark.png" alt="" width={24} height={24} className="size-5 sm:size-6" />
                  </span>
                  <span className="text-sm font-semibold tracking-[-0.03em] text-ink sm:text-base">{video.brand}</span>
                </span>
                <span className="max-w-[24ch] text-lg leading-tight font-semibold tracking-[-0.03em] text-balance text-ink sm:text-3xl">
                  {video.posterTitle}
                </span>
              </>
            )}
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-full bg-torch text-white shadow-lg transition-transform group-hover:scale-105 sm:size-20"
            >
              <Play className="size-6 translate-x-0.5 fill-current sm:size-8" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
