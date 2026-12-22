"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

/** A short muted loop. It downloads and plays only while it is on screen, never by itself with reduced motion, and can be paused. */
export function LoopVideo({ src, poster, alt, width, height, href }: { src: string; poster: string; alt: string; width: number; height: number; href: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const byHand = useRef<boolean | null>(null) // what the visitor asked for, if anything
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    const seen = new IntersectionObserver(
      ([e]) => {
        const wanted = byHand.current ?? !calm
        if (e.isIntersecting && wanted) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 }
    )
    seen.observe(v)
    return () => seen.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    byHand.current = v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const video = (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className="block h-auto w-full"
    />
  )
  return (
    <>
      <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="block">
        {video}
      </a>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the video" : "Play the video"}
        className="absolute right-2 bottom-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/80"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </>
  )
}
