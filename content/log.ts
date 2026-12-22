/**
 * The log: everything I've shipped, newest first. It is the portfolio and the
 * changelog at once, so adding something new is adding an entry at the top.
 *
 * - date: "YYYY-MM" (or "YYYY-MM-DD"), when it went out
 * - kind: a short label for what it is
 * - color: the project's own accent: its dot, its bullets and, while it is on screen, the accent of the À in the header
 * - size: "lead" for the few that matter most, "small" for a compact row; normal when left out
 * - media: a cover image, or a short muted loop with a poster. Width and height keep the page from jumping
 * - thumb: the small picture for the index at the top of the page (480 x 330)
 * - art: a drawing for a project with no picture (components/log-art.tsx), used in both places
 */
import type { ArtName } from "@/components/log-art"

export type LogLink = { label: string; href: string }

export type LogMedia = { alt: string; width: number; height: number } & (
  | { image: string }
  | { video: string; poster: string }
)

export type LogEntry = {
  slug: string
  date: string
  kind: string
  title: string
  tagline: string
  summary: string
  highlights?: string[]
  tech: string[]
  links: LogLink[]
  color: string
  size?: "lead" | "small"
  media?: LogMedia
  thumb?: string
  art?: ArtName
  icon?: string
  /** who covered it: a name, or a name with a link */
  press?: (string | LogLink)[]
}

const gh = (repo: string) => `https://github.com/avicarpio/${repo}`

export const log: LogEntry[] = [
  {
    slug: "feisar",
    date: "2026-12",
    kind: "Fan site",
    title: "FEISAR",
    tagline: "A Wipeout racing team, as if it were real",
    summary:
      "An unofficial fan site that treats FEISAR, the European team from the Wipeout games, as a real agency selling its anti-gravity racing craft. Launch the FX350, take it apart and look at its sixteen systems, see which of twelve cities builds each part, and compare eleven craft from 2048 to 2207. The craft is based on a CC BY 4.0 model by Nobby76. Made with Claude Code as a pair programmer.",
    highlights: [
      "The machinery under the skin is 3D geometry built in JavaScript",
      "Nine full-screen scenes, moved through by wheel, swipe or keyboard",
      "Still pictures take over when 3D can't load",
    ],
    tech: ["Three.js", "WebGL", "JavaScript", "Blender", "Python", "Cloudflare Pages"],
    links: [
      { label: "Launch the FX350", href: "https://feisar.pages.dev" },
      { label: "Look inside it", href: "https://feisar.pages.dev/#anatomy" },
    ],
    color: "#ffcc00",
    size: "lead",
    media: {
      video: "/log/feisar/loop.mp4",
      poster: "/log/feisar/poster.webp",
      width: 1120,
      height: 630,
      alt: "FEISAR: the blue and yellow FX350 races down its deck and out through a gate of twelve stars, which land on a map of Europe",
    },
    thumb: "/log/feisar/thumb.webp",
  },
  {
    slug: "oncodata",
    date: "2026-10",
    kind: "Data website",
    title: "oncodata.info",
    tagline: "The world's cancer statistics, explained for everyone",
    summary:
      "140 scroll-driven, animated stories built only on official figures: GLOBOCAN (WHO), SEER (US National Cancer Institute), cancer registries, ClinicalTrials.gov and NIH. Every major cancer, the rare ones and their types, in English, Spanish and Catalan. Made with nurse Yaiza Richarte Muñoz, and with Claude Code as a pair programmer.",
    highlights: [
      "Every sentence is written from the data, and checked in three languages",
      "A GitHub Action refreshes every number from its source each month",
      "Particles, scroll-driven charts and 3D anatomy, all in the browser",
    ],
    tech: ["Vite", "GSAP", "Three.js", "Canvas", "Python", "Cloudflare Pages"],
    links: [
      { label: "Visit oncodata.info", href: "https://oncodata.info" },
      {
        label: "Read the story",
        href: "https://medium.com/@avicarpio/i-turned-the-worlds-cancer-statistics-into-something-anyone-can-read-20ed670c5742",
      },
    ],
    color: "#6aa8ff",
    size: "lead",
    media: {
      video: "/log/oncodata/loop.mp4",
      poster: "/log/oncodata/poster.webp",
      width: 1280,
      height: 720,
      alt: "oncodata: the five most common cancers as bars of dots, with the deaths lit in orange",
    },
    thumb: "/log/oncodata/thumb.webp",
  },
  {
    slug: "coming-games",
    date: "2026-10",
    kind: "Android app",
    title: "Coming Games",
    tagline: "Never miss a release day",
    summary:
      "An app to follow every upcoming game on PlayStation, Xbox, Nintendo and PC, with reminders a week before, the day before and on launch day. Built from scratch and published on Google Play.",
    tech: ["Kotlin", "Jetpack Compose", "Room", "Paging", "Cloudflare Workers"],
    links: [
      { label: "Discover the app", href: "/cominggames" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.congobill.cominggames",
      },
    ],
    color: "#ff5b6e",
    size: "lead",
    icon: "/cominggames/icon-240.webp",
    media: {
      image: "/cominggames/feature-graphic.webp",
      width: 1024,
      height: 500,
      alt: "Coming Games: 'Never miss a release day' beside two phones showing upcoming games",
    },
    thumb: "/cominggames/thumb.webp",
  },
  {
    slug: "war-is-a-racket",
    date: "2026-05",
    kind: "Game jam",
    title: "War is a racket",
    tagline: "A story in under five minutes",
    summary:
      "Made with Albert Artigas in nine days for the first edition of The Shorter, The Better, a jam for short narrative games that last five minutes at most. A side-scroller you play in the browser, where the scenery transforms as the story behind the phrase unfolds. No generative AI, as the jam's rules asked.",
    highlights: ["#21 for story out of 82 entries"],
    tech: ["Unity", "WebGL"],
    links: [
      { label: "Play it", href: "https://avicarpio.itch.io/war-is-a-racket" },
      {
        label: "Jam entry",
        href: "https://itch.io/jam/the-shorter-the-better/rate/4605432",
      },
    ],
    color: "#ef5a4a",
    media: {
      image: "/log/war-is-a-racket/cover.webp",
      width: 1280,
      height: 720,
      alt: "War is a racket: an old pickup truck driving through a ruined, dimly lit city",
    },
    thumb: "/log/war-is-a-racket/thumb.webp",
  },
  {
    slug: "brickgodot",
    date: "2024-05",
    kind: "Game",
    title: "BrickGodot",
    tagline: "An idle brick-breaker",
    summary:
      "Built in Godot 4, with procedural levels, exponential difficulty, custom shaders and a mobile-first design.",
    tech: ["Godot 4", "GDScript", "GLSL"],
    links: [{ label: "GitHub", href: gh("BrickGodot") }],
    color: "#7dd3a8",
    size: "small",
    art: "bricks",
  },
  {
    slug: "plants-vs-jordis",
    date: "2024-04",
    kind: "Game jam",
    title: "Plants vs Jordis",
    tagline: "Save the roses from Sant Jordi",
    summary:
      "Made as Botzilla Games for the Sant Jordi Jam 2024. The Dragon is the kingdom's hardest-working farmer, and Sant Jordi is coming: help him grow as many roses as he can while you keep the knight and the princess from trampling the pots. I programmed it with Sara Martí, with art by Àlex Cabezas and design by Manel López. The code is open source.",
    tech: ["Unity", "WebGL", "Windows", "Linux"],
    links: [
      { label: "Play it", href: "https://sara16.itch.io/plants-vs-jordis" },
      { label: "GitHub", href: "https://github.com/BotzillaGames/DracGranger" },
    ],
    color: "#e5484d",
    media: {
      image: "/log/plants-vs-jordis/cover.webp",
      width: 1280,
      height: 910,
      alt: "Plants vs Jordis: the Dragon farmer by a field of flower pots",
    },
    thumb: "/log/plants-vs-jordis/thumb.webp",
  },
  {
    slug: "metal-hellsinger",
    date: "2022-09",
    kind: "Game mod",
    title: "Metal: Hellsinger music mod",
    tagline: "The first song mod for the game",
    summary:
      "Reverse-engineered the game's FMOD Studio audio banks to swap the Stygia level track for Sweet Home Alabama, before any public modding tools existed.",
    highlights: [
      "Custom audio injected into the proprietary .bank format",
      "Synced with the beat the game scores you on",
    ],
    press: [
      {
        label: "PCGamesN",
        href: "https://www.pcgamesn.com/metal-hellsinger/mod-sweet-home-alabama",
      },
      "TheGamer",
      {
        label: "the game's official X account",
        href: "https://x.com/MetalHellsinger/status/1571833815663869952",
      },
    ],
    tech: ["FMOD Studio", "Reverse engineering"],
    links: [
      {
        label: "See it on Reddit",
        href: "https://www.reddit.com/r/MetalHellsinger/comments/xhoo6t/sweet_home_alabama_mod_download/",
      },
      { label: "GitHub", href: gh("Metal_Hellsinger_Mod_SweetHome") },
    ],
    color: "#a78bfa",
    size: "lead",
    art: "waveform",
  },
  {
    slug: "vacunacio-bot",
    date: "2021-07",
    kind: "Tool",
    title: "Vacunació Catalunya bot",
    tagline: "Help during the vaccine rollout",
    summary:
      "Released at the peak of the COVID-19 vaccination rollout in Catalonia: a bot that filled the official CatSalut form for you, through five or six levels of nested Shadow DOM, and stopped at the SMS step, saving people hours.",
    tech: ["Node.js", "Puppeteer"],
    links: [{ label: "GitHub", href: gh("Vacunacio-CatalunyaBOT") }],
    color: "#f472b6",
    art: "shadow",
  },
  {
    slug: "factorio-time-control",
    date: "2021-06",
    kind: "Game mod",
    title: "Factorio Time Control",
    tagline: "Speed the factory up, or slow it down",
    summary:
      "A mod on the official Factorio Mod Portal: keyboard shortcuts to change the game speed, with safe limits, six keyboard layouts and a reset on new games.",
    highlights: ["22,000+ downloads", "Updated for Factorio 2.0 in 2026"],
    tech: ["Lua", "Factorio API"],
    links: [
      { label: "Mod Portal", href: "https://mods.factorio.com/mod/timeSpeed" },
      { label: "GitHub", href: gh("Factorio-Time-Control-Mod") },
    ],
    color: "#ff9f43",
    art: "belts",
  },
  {
    slug: "gameboy-island",
    date: "2021-04",
    kind: "Game",
    title: "Project Island",
    tagline: "A Game Boy game in the browser",
    summary:
      "A retro game made in GB Studio and wrapped in a JavaScript emulator, with touch controls and gamepad support.",
    tech: ["GB Studio", "JavaScript"],
    links: [
      { label: "Play it", href: "https://avicarpio.github.io/Gameboy-Project-Island/" },
      { label: "GitHub", href: gh("Gameboy-Project-Island") },
    ],
    color: "#a3e635",
    size: "small",
    art: "island",
  },
  {
    slug: "blind-fish",
    date: "2021-02",
    kind: "Game",
    title: "Blind Fish",
    tagline: "Alone, lost, and surrounded by water",
    summary:
      "A short, atmospheric horror game in low-poly 3D and pixel art: you're trapped with no way out, and something you can't see is trying to reach you. Made with the Fee Stuck Studios team: Ricard Juan, Joel López, Joan Lluís Mudarra and Charlie Bluu. Rated 5 out of 5 on itch.io.",
    tech: ["Windows", "Low-poly 3D", "Pixel art"],
    links: [{ label: "Get it on itch.io", href: "https://feestuckstudio.itch.io/blind-fish" }],
    color: "#d4d4d8",
    media: {
      image: "/log/blind-fish/cover.webp",
      width: 1280,
      height: 720,
      alt: "Blind Fish: a pixel-art figure in a dark, black and white 3D room",
    },
    thumb: "/log/blind-fish/thumb.webp",
  },
  {
    slug: "niot",
    date: "2020-06",
    kind: "Game jam",
    title: "NIOT: Now is Our Time",
    tagline: "A game that teaches how to stop the spread",
    summary:
      "Made for the Fight Covid-19 Game Jam by GameBCN and Socialpoint, as the team We Love Challenge with Ricard Juan, Joel López and Joan Lluís Mudarra. An educational puzzle game for Android: it's a possible future where the virus could go worldwide, and each level's mechanics teach one of the measures that keep it from spreading.",
    tech: ["Android"],
    links: [{ label: "Get it on itch.io", href: "https://feestuckstudio.itch.io/niot" }],
    color: "#f2c94c",
    media: {
      image: "/log/niot/cover.webp",
      width: 613,
      height: 345,
      alt: "NIOT: the title over a low-poly Earth",
    },
    thumb: "/log/niot/thumb.webp",
  },
  {
    slug: "blackjack",
    date: "2020-03",
    kind: "Game",
    title: "Blackjack",
    tagline: "From scratch in Java, with a betting simulator",
    summary:
      "The full strategy table, soft-17 dealer rules, recursive splits, and a 100-round simulator to test the Martingale betting strategy.",
    tech: ["Java", "OOP", "Algorithms"],
    links: [{ label: "GitHub", href: gh("Blackjack") }],
    color: "#38bdf8",
    size: "small",
    art: "cards",
  },
]

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export const formatDate = (d: string) => {
  const [y, m] = d.split("-")
  return `${MONTHS[Number(m) - 1]} ${y}`
}
