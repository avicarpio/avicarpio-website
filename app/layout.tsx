import type { Metadata } from "next"

import "./globals.css"
import { SITE_URL } from "@/content/site"

// Each page loads its own fonts: Geist and Instrument Serif at home (lib/fonts-home.ts), Outfit for Coming Games
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Àlex Vicente Carpio — Software engineer in Barcelona",
    template: "%s · Àlex Vicente Carpio",
  },
  description:
    "Software engineer in Barcelona. A running log of the apps, games, mods and websites I make: FEISAR, oncodata.info, Coming Games and more.",
  openGraph: { siteName: "avicarpio.com", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-[var(--brand-night)]">{children}</body>
    </html>
  )
}
