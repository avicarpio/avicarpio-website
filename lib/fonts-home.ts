import { Geist, Instrument_Serif } from "next/font/google"

// the home page: Geist, with Instrument Serif italic for accents
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-display" })
