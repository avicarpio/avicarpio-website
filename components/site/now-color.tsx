"use client"

import { useEffect } from "react"

/** The project in the middle of the screen lends its colour to the site (--now): the accent of the À in the header, and the year beside it. */
export function NowColor() {
  useEffect(() => {
    const root = document.documentElement
    const seen = new IntersectionObserver(
      (list) => {
        for (const e of list) if (e.isIntersecting) root.style.setProperty("--now", (e.target as HTMLElement).dataset.color ?? "")
      },
      { rootMargin: "-42% 0px -52% 0px" }
    )
    document.querySelectorAll<HTMLElement>("[data-color]").forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
  return null
}
