"use client"

import { useEffect } from "react"
import { markSvg } from "@/lib/mark"

/** The project in the middle of the screen lends its colour to the site (--now): the accent of the À in the header, and the solid half of the icon in the tab. */
export function NowColor() {
  useEffect(() => {
    const root = document.documentElement
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    const still = icon?.getAttribute("href")
    let last = ""
    const show = (color: string) => {
      if (!color || color === last) return
      last = color
      root.style.setProperty("--now", color)
      if (icon) icon.href = `data:image/svg+xml,${encodeURIComponent(markSvg(color))}`
    }
    const seen = new IntersectionObserver(
      (list) => {
        for (const e of list) if (e.isIntersecting) show((e.target as HTMLElement).dataset.color ?? "")
      },
      { rootMargin: "-42% 0px -52% 0px" }
    )
    document.querySelectorAll<HTMLElement>("[data-color]").forEach((el) => seen.observe(el))
    return () => {
      seen.disconnect()
      if (icon && still) icon.setAttribute("href", still) // the next page keeps the still one
    }
  }, [])
  return null
}
