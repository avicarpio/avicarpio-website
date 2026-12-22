import type { Metadata } from "next"
import { Geist, Instrument_Serif } from "next/font/google"
import Link from "next/link"

// the home page's fonts, but not preloaded: Next puts what this page preloads on every other page too
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", preload: false })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-display", preload: false })

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <main className={`home ${geist.variable} ${serif.variable} flex min-h-svh flex-col items-start justify-center gap-8 px-6 sm:px-[12vw]`}>
      <h1 className="max-w-3xl text-5xl leading-[1.04] font-semibold tracking-tight sm:text-7xl">
        This page isn&apos;t in <span className="font-display font-normal whitespace-nowrap italic">the log.</span>
      </h1>
      <p className="text-lg text-[var(--soft)]">Nothing lives at this address. What I&apos;ve made does live here:</p>
      <div className="flex flex-wrap gap-2.5">
        <Link href="/" className="inline-flex h-11 items-center rounded-full bg-[var(--paper)] px-5 text-sm font-medium text-[var(--ink)]">
          Back to the log
        </Link>
        <Link href="/cominggames" prefetch={false} className="inline-flex h-11 items-center rounded-full border border-[var(--line)] px-5 text-sm font-medium">
          Coming Games
        </Link>
      </div>
    </main>
  )
}
