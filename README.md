# avicarpio.com

My personal site: a running log of what I make, my portfolio and a bit about me. It's a static
Next.js site (`output: 'export'`), built into `out/`.

- `/`: the home page. A neutral, editorial look: Geist, with Instrument Serif for accents.
  The only colour comes from the work: the project in the middle of the screen lends its own to the
  accent of the À in the header.
- `/cominggames`: the page for Coming Games, in the app's own colours.

## Adding something new

Everything on the home page's log comes from [`content/log.ts`](content/log.ts). To add a new
project or release, add an entry **at the top** of the `log` array:

```ts
{
  slug: "my-thing",
  date: "2026-11",            // when it went out
  kind: "Android app",        // a short label
  title: "My thing",
  tagline: "One line that says why it matters",
  summary: "Two or three sentences.",
  tech: ["Kotlin"],
  links: [{ label: "Visit", href: "https://…" }],
  color: "#6aa8ff",           // its accent: the dot, the bullets, the À in the header
  size: "lead",               // "lead" (large), "small" (a compact row), or leave it out
  media: { image: "/log/my-thing/cover.webp", width: 1280, height: 720, alt: "…" },  // or video + poster
  thumb: "/log/my-thing/thumb.webp",  // 480 x 330, for the index at the top of the page
},
```

No picture? Add a small drawing to [`components/log-art.tsx`](components/log-art.tsx) and use
`art: "its-name"` instead of `media` and `thumb`.

The newest entry is shown at the top of the page as **Latest**; the rest are grouped by year.
Images and videos go in `public/log/<slug>/`. Each entry can be linked to with its slug: `/#my-thing`.

Email addresses go through [`components/site/email-link.tsx`](components/site/email-link.tsx), which
keeps Cloudflare's email obfuscation from rewriting them (it made React build the page twice).

## Commands

```bash
pnpm dev        # dev server
pnpm build      # static build into out/
pnpm typecheck
pnpm lint
```
