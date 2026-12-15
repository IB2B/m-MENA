"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { LoaderCircle, Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"

import { track } from "@/lib/track"

// The hero's sales video (16:9), an MP4 from /public (file, cover and captions: src/content/media.ts).
// - Framed: a light grey bezel with a thin ring, so the light video stands out from the white page.
//   Flat, no shadows.
// - Before play: the cover (an image, or a TORCH title card without one) with a play button and the
//   length ("0:31"). Nothing of the video loads until then (preload="none").
// - Clicking the cover plays it in place, with sound (it's the visitor's own click, so browsers allow
//   it; no autoplay). The cover stays, with a spinner, until the first frame plays.
// - Then our own controls, never the browser's: a small white bar at the bottom with play/pause, the
//   time, an orange progress bar you can drag, sound and full screen. It hides while the video plays
//   and the pointer rests, and comes back on move, tap, keyboard focus, pause and at the end.
//   Click the video to pause or play, double-click for full screen. playsInline keeps it in the page on
//   iPhones; there, full screen uses the phone's own video player (iOS has no full screen for a div).
// - Captions in the page language are on by default (many people watch with the sound off).
// - Events (after cookie consent only, lib/track.ts): video_play, video_50, video_complete.

export type VideoCopy = {
  playLabel: string // the cover button, for screen readers
  posterTitle: string // on the title card
  languageNote: string // beside the length, when the video is in another language ("" for none)
  length: string // "0:31", on the cover
  lengthLabel: string // "Length: 31 seconds", for screen readers
  controls: {
    play: string
    pause: string
    replay: string
    mute: string
    unmute: string
    fullscreen: string
    exitFullscreen: string
    seek: string // the progress bar
  }
}

export type VideoMedia = {
  src: string
  poster: string | null
  captions: { src: string; lang: string; label: string }[]
}

type State = "cover" | "loading" | "started"

// iPhone Safari: full screen only for the <video> itself
type IosVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void; webkitSupportsFullscreen?: boolean }

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-torch focus-visible:ring-offset-2"
/** Full screen for the player (most browsers) or for the video alone (iPhone). Never changes. */
const canFullscreenNow = () => document.fullscreenEnabled || "webkitEnterFullscreen" in HTMLVideoElement.prototype
const noSubscribe = () => () => {}

const iconButton = `grid size-8 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] motion-reduce:transition-none ${ring} focus-visible:ring-offset-0`

/** 75.4 → "1:15" */
function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export function VslVideo({ copy, media, lang }: { copy: VideoCopy; media: VideoMedia; lang: string }) {
  const [state, setState] = useState<State>("cover")
  const [paused, setPaused] = useState(true)
  const [ended, setEnded] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [active, setActive] = useState(true) // pointer moved recently, or focus is in the controls
  const [fullscreen, setFullscreen] = useState(false)
  const canFullscreen = useSyncExternalStore(noSubscribe, canFullscreenNow, () => false)

  const box = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLVideoElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const idle = useRef<number | undefined>(undefined)
  const dragging = useRef(false)
  const quietTap = useRef(false) // a touch on the video while the controls were hidden: only show them
  const sent = useRef({ play: false, half: false })

  const c = copy.controls

  // Full screen: the whole player (so our controls stay), or the iPhone's video player
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === box.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  // Smooth progress bar while playing (timeupdate alone moves it in jumps, ~4 times a second)
  useEffect(() => {
    if (paused) return
    let frame = 0
    const tick = () => {
      if (ref.current && !dragging.current) setTime(ref.current.currentTime)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused])

  useEffect(() => () => window.clearTimeout(idle.current), [])

  /** Show the controls, and hide them again after 2.5 s without a move (only while playing). */
  const wake = () => {
    setActive(true)
    window.clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setActive(false), 2500)
  }

  const start = () => {
    const video = ref.current
    if (!video) return
    setState("loading")
    video.muted = false
    video.play().catch(() => setState("cover")) // blocked or missing file: show the cover again
  }

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused || video.ended) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
    wake()
  }

  const toggleMute = () => {
    const video = ref.current
    if (!video) return
    video.muted = !video.muted
    wake()
  }

  const toggleFullscreen = () => {
    const video = ref.current as IosVideo | null
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (document.fullscreenEnabled && box.current) {
      box.current.requestFullscreen().catch(() => {})
    } else {
      video?.webkitEnterFullscreen?.()
    }
  }

  const seekTo = (seconds: number) => {
    const video = ref.current
    if (!video || !duration) return
    const next = Math.min(Math.max(seconds, 0), duration)
    video.currentTime = next
    setTime(next)
    if (next < duration) setEnded(false)
  }

  const seekToPointer = (clientX: number) => {
    const rect = bar.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    seekTo(((clientX - rect.left) / rect.width) * duration)
  }

  const progress = duration > 0 ? Math.min(time / duration, 1) : 0
  const total = Math.round(duration) // 30.99 s → "0:31", as on the cover
  const shown = ended || (duration > 0 && time >= duration - 0.05) ? total : time
  const controlsVisible = state === "started" && (paused || ended || active)

  return (
    // The bezel: what makes the block stand out from the white page
    <div className="rounded-[26px] bg-hairline-soft p-1.5 ring-1 ring-ink/10 sm:rounded-[28px] sm:p-2">
      {/* Left to right in every language, like other video players */}
      <div
        ref={box}
        dir="ltr"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") wake()
        }}
        onPointerDown={(e) => {
          quietTap.current = e.pointerType !== "mouse" && !controlsVisible
          wake()
        }}
        onFocusCapture={() => {
          setActive(true)
          window.clearTimeout(idle.current)
        }}
        onBlurCapture={wake}
        className={`relative aspect-video w-full overflow-hidden bg-cream ${
          fullscreen ? "rounded-none" : "rounded-[20px] ring-1 ring-ink/10"
        } ${state === "started" && !controlsVisible ? "cursor-none" : ""}`}
      >
        <video
          ref={ref}
          src={media.src}
          playsInline
          preload="none"
          onClick={() => {
            if (state === "started" && !quietTap.current) toggle()
          }}
          onDoubleClick={state === "started" && canFullscreen ? toggleFullscreen : undefined}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onPlay={() => {
            setPaused(false)
            setEnded(false)
            wake()
          }}
          onPause={() => setPaused(true)}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => {
            setWaiting(false)
            setState("started")
            if (!sent.current.play) {
              sent.current.play = true
              track("video_play")
            }
          }}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onTimeUpdate={(e) => {
            const { currentTime, duration, ended } = e.currentTarget
            if (!dragging.current) setTime(currentTime)
            setEnded(ended) // also when dragged to the end while paused (no "ended" event then)
            if (!sent.current.half && duration > 0 && currentTime / duration >= 0.5) {
              sent.current.half = true
              track("video_50")
            }
          }}
          onEnded={() => {
            setEnded(true)
            setPaused(true)
            track("video_complete")
          }}
          className={`absolute inset-0 size-full bg-cream ${fullscreen ? "object-contain" : "object-cover"}`}
        >
          {media.captions.map((t) => (
            <track key={t.src} kind="captions" src={t.src} srcLang={t.lang} label={t.label} default={t.lang === lang} />
          ))}
        </video>

        {state !== "started" && (
          <button
            type="button"
            onClick={start}
            disabled={state === "loading"}
            aria-label={`${[copy.playLabel, copy.lengthLabel, copy.languageNote].filter(Boolean).join(". ")}`}
            className={`group absolute inset-0 grid place-items-center ${media.poster ? "" : "bg-cream"} ${ring} focus-visible:ring-offset-0`}
          >
            {media.poster ? (
              // Above the fold on most screens: loaded first (it's the page's largest image)
              <Image src={media.poster} alt="" fill priority sizes="(min-width: 1024px) 880px, 100vw" className="object-cover" />
            ) : null}

            <span className="relative flex flex-col items-center gap-3 px-6 text-center sm:gap-5">
              {!media.poster && (
                <>
                  <span className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-lg border border-line bg-white sm:size-8">
                      <Image src="/brand/torch-mark.png" alt="" width={24} height={24} className="size-5 sm:size-6" />
                    </span>
                    <span className="text-sm font-semibold tracking-[-0.03em] text-ink sm:text-base">TORCH</span>
                  </span>
                  <span dir="auto" className="max-w-[24ch] text-lg leading-tight font-light tracking-[-0.03em] text-balance text-ink sm:text-3xl">
                    {copy.posterTitle}
                  </span>
                </>
              )}
              <span
                aria-hidden="true"
                className="grid size-14 place-items-center rounded-full bg-torch text-white ring-8 ring-torch/15 transition-transform group-hover:scale-105 group-disabled:scale-100 motion-reduce:transition-none sm:size-20"
              >
                {state === "loading" ? (
                  <LoaderCircle className="size-6 animate-spin motion-reduce:animate-none sm:size-8" />
                ) : (
                  <Play className="size-6 translate-x-0.5 fill-current sm:size-8" />
                )}
              </span>
            </span>

            {/* Length, bottom left (screen readers get it from the button's label) */}
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ink tabular-nums ring-1 ring-ink/10 sm:bottom-4 sm:left-4"
            >
              <Play className="size-3 fill-current" />
              {copy.length}
              {copy.languageNote && <span dir="auto">{copy.languageNote}</span>}
            </span>
          </button>
        )}

        {/* Our controls: one small white bar, no dark gradient over the video */}
        {state === "started" && (
          <div
            className={`absolute inset-x-2 bottom-2 flex h-10 items-center gap-1 rounded-full bg-white/95 px-1 ring-1 ring-ink/10 backdrop-blur transition-[opacity,translate] duration-200 motion-reduce:transition-none sm:inset-x-4 sm:bottom-4 sm:gap-2 sm:px-1.5 ${
              controlsVisible ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={toggle}
              aria-label={ended ? c.replay : paused ? c.play : c.pause}
              title={ended ? c.replay : paused ? c.play : c.pause}
              className={iconButton}
            >
              {waiting && !paused ? (
                <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
              ) : ended ? (
                <RotateCcw className="size-4" />
              ) : paused ? (
                <Play className="size-4 translate-x-px fill-current" />
              ) : (
                <Pause className="size-4 fill-current" />
              )}
            </button>

            {/* Time: elapsed / length, in the same figures as the cover ("0:31") */}
            <span className="shrink-0 text-xs font-medium text-ink tabular-nums">
              {clock(shown)}
              <span className="text-mute"> / {clock(total)}</span>
            </span>

            {/* Progress: drag or click anywhere on it; arrow keys move 5 s */}
            <div
              ref={bar}
              role="slider"
              tabIndex={0}
              aria-label={c.seek}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={Math.floor(shown)}
              aria-valuetext={`${clock(shown)} / ${clock(total)}`}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                dragging.current = true
                seekToPointer(e.clientX)
              }}
              onPointerMove={(e) => {
                if (dragging.current) seekToPointer(e.clientX)
              }}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
              onKeyDown={(e) => {
                const keys: Record<string, number> = {
                  ArrowLeft: time - 5,
                  ArrowDown: time - 5,
                  ArrowRight: time + 5,
                  ArrowUp: time + 5,
                  Home: 0,
                  End: duration,
                }
                if (e.key in keys) {
                  e.preventDefault()
                  seekTo(keys[e.key])
                }
              }}
              className={`group/bar relative mx-1 flex h-8 min-w-0 flex-1 cursor-pointer touch-none items-center rounded-full ${ring} focus-visible:ring-offset-0`}
            >
              <span className="relative h-1 w-full overflow-hidden rounded-full bg-ink/10">
                <span className="absolute inset-y-0 left-0 rounded-full bg-torch" style={{ width: `${progress * 100}%` }} />
              </span>
              <span
                aria-hidden="true"
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-torch transition-transform group-hover/bar:scale-100 group-focus-visible/bar:scale-100 group-active/bar:scale-100 motion-reduce:transition-none"
                style={{ left: `${progress * 100}%` }}
              />
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? c.unmute : c.mute}
              title={muted ? c.unmute : c.mute}
              className={iconButton}
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>

            {canFullscreen && (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? c.exitFullscreen : c.fullscreen}
                title={fullscreen ? c.exitFullscreen : c.fullscreen}
                className={iconButton}
              >
                {fullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
