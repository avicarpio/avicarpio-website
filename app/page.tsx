import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import { FadeIn, Rise } from "@/components/fade-in"
import { LogArt } from "@/components/log-art"
import { LoopVideo } from "@/components/loop-video"
import { EmailLink, MAIL_ICON } from "@/components/site/email-link"
import { SiteFooter } from "@/components/site/footer"
import { NowColor } from "@/components/site/now-color"
import { formatDate, log, type LogEntry, type LogLink } from "@/content/log"
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/content/site"
import { geist, serif } from "@/lib/fonts-home"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: { absolute: "Àlex Vicente Carpio — Software engineer in Barcelona: Unity, games and the web" },
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "avicarpio.com",
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Àlex Vicente Carpio: I make the things I wish existed",
    description: "Apps, games, mods and websites by a software engineer in Barcelona.",
  },
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const experience = {
  company: "Watchity",
  location: "Barcelona",
  roles: [
    {
      title: "Software Engineer",
      period: "Oct 2021 – Present",
      description:
        "Creator and maintainer of Mixer, the Unity app used in Watchity Studio. I also build frontend apps.",
    },
    {
      title: "Project Intern",
      period: "Jan 2021 – Sep 2021",
      description: "Developed a cloud video application with Unity.",
    },
  ],
  before: "Retail Vendor at División Negocios Reunidos SL, Terrassa",
  beforePeriod: "Nov 2019 – Jul 2021",
}

const education = [
  {
    title: "Degree in Multimedia Engineering, specialising in Video Games",
    original: "Grau en Enginyeria Multimèdia, Menció en Videojocs",
    place: "La Salle BCN",
    period: "2016 – 2021",
  },
  {
    title: "Technology baccalaureate",
    original: "Batxillerat Tecnològic",
    place: "STUCOM Centre d'Estudis",
    period: "2014 – 2016",
  },
  { title: "CCNA 1", place: "Cisco", period: "" },
]

const languages = [
  { name: "Català", lang: "ca", level: "Native" },
  { name: "Español", lang: "es", level: "Native" },
  { name: "English", lang: "en", level: "Professional" },
  { name: "Français", lang: "fr", level: "Elementary" },
  { name: "中文", lang: "zh-Hans", level: "Beginner" },
]

/** what I can do, and where to see it: a name with a slug links to its entry in the log */
const areas: { name: string; with: string; proof: (string | { slug: string; label: string })[] }[] = [
  {
    name: "Unity and C#",
    with: "Games, tools and WebGL",
    proof: ["Mixer at Watchity", { slug: "war-is-a-racket", label: "War is a racket" }, { slug: "plants-vs-jordis", label: "Plants vs Jordis" }],
  },
  {
    name: "3D and motion on the web",
    with: "Three.js, WebGL, GSAP, Canvas",
    proof: [{ slug: "feisar", label: "FEISAR" }, { slug: "oncodata", label: "oncodata.info" }],
  },
  {
    name: "Android",
    with: "Kotlin, Jetpack Compose, Room",
    proof: [{ slug: "coming-games", label: "Coming Games" }],
  },
  {
    name: "Data and services",
    with: "Python, GitHub Actions, Cloudflare",
    proof: [{ slug: "oncodata", label: "oncodata.info" }, { slug: "coming-games", label: "Coming Games" }],
  },
  {
    name: "Mods and tools",
    with: "Lua, FMOD Studio, Node.js, Puppeteer",
    proof: [
      { slug: "metal-hellsinger", label: "Metal: Hellsinger" },
      { slug: "factorio-time-control", label: "Factorio" },
      { slug: "vacunacio-bot", label: "Vacunació bot" },
    ],
  },
]
const also = ["TypeScript", "JavaScript", "Angular", "NgRx", "Java", "C++", "PHP", "MySQL", "Git"]

const navLinks = [
  { label: "Log", href: "#log" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const isExternal = (href: string) => href.startsWith("http")
const outside = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})

const PILL = "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium"
const FILLED = `${PILL} bg-[var(--paper)] text-[var(--ink)] transition-opacity hover:opacity-85`
const OUTLINED = `${PILL} border border-[var(--line)] text-[var(--paper)]/85 transition-colors hover:border-white/30 hover:text-white`

function EntryLink({ link, title, look = "outlined" }: { link: LogLink; title: string; look?: "filled" | "outlined" | "plain" }) {
  const cls =
    look === "filled"
      ? FILLED
      : look === "outlined"
        ? OUTLINED
        : "prose-link inline-flex min-h-11 items-center gap-1 text-sm font-medium md:min-h-8"
  const Icon = isExternal(link.href) ? ArrowUpRight : ArrowRight
  const inside = (
    <>
      {link.label}
      <span className="sr-only">
        {" "}
        ({title}
        {isExternal(link.href) ? ", opens in a new tab" : ""})
      </span>{" "}
      <Icon className="h-4 w-4" aria-hidden />
    </>
  )
  return isExternal(link.href) ? (
    <a href={link.href} {...outside(link.href)} className={cls}>
      {inside}
    </a>
  ) : (
    <Link href={link.href} prefetch={false} className={cls}>
      {inside}
    </Link>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs text-[var(--soft)]">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Kind({ entry }: { entry: LogEntry }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--soft)] uppercase">
      <span
        aria-hidden
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: entry.color, boxShadow: `0 0 12px ${entry.color}` }}
      />
      {entry.kind} · {formatDate(entry.date)}
    </p>
  )
}

function Highlights({ entry }: { entry: LogEntry }) {
  if (!entry.highlights) return null
  return (
    <ul className="flex flex-col gap-1.5">
      {entry.highlights.map((h) => (
        <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--paper)]/80">
          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: entry.color }} />
          {h}
        </li>
      ))}
    </ul>
  )
}

/** The picture of a project: a loop, a cover or a drawing. A click on it goes where the project's first button goes. */
function Media({ entry, eager, className }: { entry: LogEntry; eager?: boolean; className?: string }) {
  const m = entry.media
  const to = entry.links[0].href
  // the button beside it already says where this goes: keyboards and screen readers get one link, not two
  const linked = (picture: React.ReactNode) =>
    isExternal(to) ? (
      <a href={to} {...outside(to)} tabIndex={-1} aria-hidden={m ? undefined : true} className="block">
        {picture}
      </a>
    ) : (
      <Link href={to} prefetch={false} tabIndex={-1} className="block">
        {picture}
      </Link>
    )
  return (
    <div
      className={cn("shot relative self-start overflow-hidden rounded-2xl bg-black", className)}
      style={{ "--c": entry.color } as React.CSSProperties}
    >
      {!m ? (
        entry.art && linked(<LogArt name={entry.art} color={entry.color} className="block aspect-video h-auto w-full" />)
      ) : "video" in m ? (
        <LoopVideo src={m.video} poster={m.poster} alt={m.alt} width={m.width} height={m.height} href={to} />
      ) : (
        linked(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={m.image}
            alt={m.alt}
            width={m.width}
            height={m.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full"
          />
        )
      )}
    </div>
  )
}

/** Every project as a small picture: the way in, and a table of contents. */
function Index({ entries, big, className }: { entries: LogEntry[]; big?: boolean; className?: string }) {
  return (
    <nav aria-label="All projects" className={cn("tiles grid grid-cols-4 gap-2", className)}>
      {entries.map((e, i) => (
        <a
          key={e.slug}
          href={`#${e.slug}`}
          className={cn("tile", big && i === 0 ? "col-span-4 aspect-[16/9]" : "aspect-[16/11]")}
          style={{ "--c": e.color } as React.CSSProperties}
        >
          {e.thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={e.thumb}
              alt=""
              width={480}
              height={330}
              loading="lazy"
              decoding="async"
              className={cn("h-full w-full object-cover", big && i === 0 && "object-[50%_12%]")}
            />
          ) : (
            e.art && <LogArt name={e.art} color={e.color} className="block h-full w-full" />
          )}
          <span className="tile-name">{e.title}</span>
        </a>
      ))}
    </nav>
  )
}

/** The newest entry, at the top of the page. */
function Latest({ entry }: { entry: LogEntry }) {
  return (
    <article id={entry.slug} data-color={entry.color} className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
      <Media entry={entry} eager />
      <div className="flex flex-col items-start gap-5">
        <p className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[var(--paper)]/80 uppercase">
          Latest
        </p>
        <Kind entry={entry} />
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">{entry.title}</h2>
        <p className="font-display text-2xl leading-snug text-[var(--paper)]/90 italic">{entry.tagline}</p>
        <p className="leading-relaxed text-pretty text-[var(--soft)]">{entry.summary}</p>
        <Highlights entry={entry} />
        <Tags items={entry.tech} />
        <div className="flex flex-wrap gap-2 pt-1">
          {entry.links.map((l, i) => (
            <EntryLink key={l.href} link={l} title={entry.title} look={i === 0 ? "filled" : "outlined"} />
          ))}
        </div>
      </div>
    </article>
  )
}

function Press({ entry }: { entry: LogEntry }) {
  if (!entry.press) return null
  return (
    <p className="text-sm text-[var(--soft)]">
      Covered by{" "}
      {entry.press.map((p, i) => (
        <span key={typeof p === "string" ? p : p.href}>
          {i > 0 && (i === entry.press!.length - 1 ? " and " : ", ")}
          {typeof p === "string" ? (
            <span className="text-[var(--paper)]">{p}</span>
          ) : (
            <a href={p.href} {...outside(p.href)} className="prose-link">
              {p.label}
            </a>
          )}
        </span>
      ))}
    </p>
  )
}

/** One entry of the log. Its size says how much it matters: "lead" is larger, "small" is a compact row. */
function Entry({ entry }: { entry: LogEntry }) {
  const lead = entry.size === "lead"
  if (entry.size === "small")
    return (
      <article
        id={entry.slug}
        data-color={entry.color}
        className="grid grid-cols-[1fr_6.5rem] gap-5 py-7 sm:grid-cols-[1fr_14rem] sm:gap-10"
      >
        <div className="flex flex-col items-start gap-1.5">
          <Kind entry={entry} />
          <h4 className="mt-1 text-xl font-semibold tracking-tight">{entry.title}</h4>
          <p className="max-w-2xl text-[15px] leading-relaxed text-pretty text-[var(--soft)]">
            {entry.tagline}. {entry.summary}
          </p>
          <div className="flex flex-wrap gap-x-5">
            {entry.links.map((l) => (
              <EntryLink key={l.href} link={l} title={entry.title} look="plain" />
            ))}
          </div>
        </div>
        <Media entry={entry} className="rounded-xl" />
      </article>
    )
  return (
    <article
      id={entry.slug}
      data-color={entry.color}
      className={cn("grid gap-6 py-10 md:gap-10", lead ? "md:grid-cols-[1fr_1.2fr] md:py-14" : "md:grid-cols-[1.1fr_1fr]")}
    >
      <div className={cn("flex flex-col items-start", lead ? "gap-4" : "gap-3")}>
        <Kind entry={entry} />
        <div className="flex items-center gap-3">
          {entry.icon && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={entry.icon} alt="" width={44} height={44} className="h-11 w-11 rounded-[0.7rem]" loading="lazy" />
          )}
          <h4 className={cn("font-semibold tracking-tight text-balance", lead ? "text-3xl sm:text-4xl" : "text-2xl")}>{entry.title}</h4>
        </div>
        <p className={cn("tagline font-display text-[var(--paper)]/90 italic", lead ? "text-2xl" : "text-xl")}>{entry.tagline}</p>
        <Press entry={entry} />
        <p className="max-w-2xl leading-relaxed text-pretty text-[var(--soft)]">{entry.summary}</p>
        <Highlights entry={entry} />
        <Tags items={entry.tech} />
        <div className="flex flex-wrap gap-2 pt-1">
          {entry.links.map((l, i) => (
            <EntryLink key={l.href} link={l} title={entry.title} look={lead && i === 0 ? "filled" : "outlined"} />
          ))}
        </div>
      </div>
      <Media entry={entry} className="order-first md:order-none" />
    </article>
  )
}

const LABEL = "text-xs font-semibold tracking-[0.16em] text-[var(--soft)] uppercase"

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Àlex Vicente Carpio",
    url: `${SITE_URL}/`,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Watchity" },
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    sameAs: [LINKEDIN_URL, GITHUB_URL, "https://avicarpio.itch.io", "https://medium.com/@avicarpio"],
  },
}

export default function Page() {
  const [latest, ...rest] = log
  // the log grouped by year, newest first
  const years = [...new Set(rest.map((e) => e.date.slice(0, 4)))]

  return (
    <div className={cn("home relative isolate flex min-h-svh w-full flex-col items-center overflow-x-clip", geist.variable, serif.variable)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <NowColor />
      <div aria-hidden className="home-glow pointer-events-none absolute inset-0 -z-10" />

      <header className="sticky top-0 z-50 w-full border-b border-[var(--line)] bg-[var(--ink)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#top" aria-label="Àlex Vicente, back to the top" className="font-display text-[1.75rem] leading-none whitespace-nowrap italic">
            <span className="accent-a">À</span>lex Vicente
          </a>
          <nav aria-label="Main" className="-mr-3 flex items-center">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="flex h-11 items-center rounded-full px-3 text-sm text-[var(--soft)] transition-colors hover:text-[var(--paper)]"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex w-full flex-col items-center">
        {/* Hero: who, and everything there is to see */}
        <section
          id="top"
          className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-16 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <div>
            <Rise>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--soft)]">
                <span className="font-medium text-[var(--paper)]">Àlex Vicente Carpio</span>
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> Software engineer in Barcelona
                </span>
              </p>
            </Rise>
            <Rise delay={60}>
              <h1 className="mt-6 text-5xl leading-[1.04] font-semibold tracking-tight sm:text-7xl">
                I make the things{" "}
                <span className="font-display block font-normal whitespace-nowrap text-[var(--paper)]/90 italic">I wish existed.</span>
              </h1>
            </Rise>
            <Rise delay={120}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-[var(--soft)]">
                <a href="#feisar" className="prose-link">A Wipeout racing team</a> brought to life in 3D.{" "}
                <a href="#oncodata" className="prose-link">A site</a> that makes cancer statistics readable.{" "}
                <a href="#coming-games" className="prose-link">An app</a> so I never miss a game release.{" "}
                <a href="#metal-hellsinger" className="prose-link">The first music mod</a> for Metal: Hellsinger. By day I&apos;m at Watchity, where I
                created Mixer, a Unity app; this page is the log of everything else.
              </p>
            </Rise>
            <Rise delay={180}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={`#${latest.slug}`} className={FILLED}>
                  See the work <ArrowDown className="h-4 w-4" aria-hidden />
                </a>
                <a href={LINKEDIN_URL} {...outside(LINKEDIN_URL)} className={OUTLINED}>
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                </a>
                <a href={GITHUB_URL} {...outside(GITHUB_URL)} className={OUTLINED}>
                  <GithubIcon className="h-4 w-4" /> GitHub
                </a>
                <EmailLink email={CONTACT_EMAIL} label="Email" className={OUTLINED} icon={MAIL_ICON} />
              </div>
            </Rise>
          </div>
          <Rise delay={200} className="hidden lg:block">
            <Index entries={log} big />
          </Rise>
        </section>

        {/* The latest thing I shipped */}
        <section aria-label="Latest" className="mx-auto w-full max-w-6xl px-6 pb-24">
          <FadeIn>
            <Latest entry={latest} />
          </FadeIn>
        </section>

        {/* The log */}
        <section id="log" className="mx-auto w-full max-w-6xl px-6 pb-24">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                The <span className="font-display font-normal italic">log</span>
              </h2>
              <p className="max-w-sm text-sm text-[var(--soft)]">
                What I&apos;ve shipped outside work, newest first: apps, games, mods, tools and websites.
              </p>
              <Index entries={rest} className="w-full pt-2 lg:hidden" />
            </div>
          </FadeIn>
          {years.map((year) => (
            <div key={year} className="grid gap-x-10 border-b border-[var(--line)] md:grid-cols-[6rem_1fr]">
              <div className="pt-10 md:sticky md:top-20 md:self-start">
                <h3 className="font-display text-4xl text-[var(--faint)] italic">{year}</h3>
              </div>
              <div className="divide-y divide-[var(--line)]">
                {rest
                  .filter((e) => e.date.startsWith(year))
                  .map((e) => (
                    <FadeIn key={e.slug}>
                      <Entry entry={e} />
                    </FadeIn>
                  ))}
              </div>
            </div>
          ))}
        </section>

        {/* About */}
        <section id="about" data-color={latest.color} className="mx-auto w-full max-w-6xl px-6 pb-24">
          <FadeIn>
            <h2 className="border-b border-[var(--line)] pb-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              About <span className="font-display font-normal italic">me</span>
            </h2>
          </FadeIn>
          <FadeIn>
            <h3 className={`${LABEL} pt-10`}>What I work with</h3>
            <ul className="mt-3 divide-y divide-[var(--line)] border-b border-[var(--line)]">
              {areas.map((a) => (
                <li key={a.name} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[1.1fr_1.2fr_1.6fr] md:items-baseline">
                  <span className="text-lg font-medium">{a.name}</span>
                  <span className="text-[var(--soft)]">{a.with}</span>
                  <span>
                    {a.proof.map((q, i) => (
                      <span key={typeof q === "string" ? q : q.slug}>
                        {i > 0 && ", "}
                        {typeof q === "string" ? (
                          q
                        ) : (
                          <a href={`#${q.slug}`} className="prose-link">
                            {q.label}
                          </a>
                        )}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[var(--soft)]">Also: {also.join(", ")}.</p>
          </FadeIn>
          <div className="grid gap-12 pt-14 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <FadeIn>
              <h3 className={LABEL}>Experience</h3>
              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {experience.company} <span className="text-base font-normal text-[var(--soft)]">· {experience.location}</span>
              </p>
              <ul className="mt-4 flex flex-col gap-5 border-l border-[var(--line)] pl-5">
                {experience.roles.map((x) => (
                  <li key={x.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="text-lg font-medium">{x.title}</span>
                      <span className="text-sm text-[var(--soft)]">{x.period}</span>
                    </div>
                    <p className="mt-1 text-[var(--paper)]/80">{x.description}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex flex-wrap justify-between gap-x-4 text-sm text-[var(--soft)]">
                <span>Before: {experience.before}</span> <span>{experience.beforePeriod}</span>
              </p>
              <figure className="mt-12 border-l border-[var(--line)] pl-5">
                <blockquote className="tagline font-display text-xl leading-snug text-[var(--paper)]/85 italic">
                  “The right man in the wrong place can make all the difference in the world.”
                </blockquote>
                <figcaption className="mt-2 text-xs tracking-[0.16em] text-[var(--faint)] uppercase">G-Man, Half-Life</figcaption>
              </figure>
            </FadeIn>
            <FadeIn className="flex flex-col gap-12">
              <div>
                <h3 className={LABEL}>Education</h3>
                <ul className="mt-5 flex flex-col gap-5">
                  {education.map((x) => (
                    <li key={x.title}>
                      <p className="font-medium text-pretty">{x.title}</p>
                      {x.original && (
                        <p lang="ca" className="text-sm text-[var(--soft)]">
                          {x.original}
                        </p>
                      )}
                      <p className="text-sm text-[var(--soft)]">
                        {x.place}
                        {x.period && ` · ${x.period}`}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={LABEL}>Languages</h3>
                <ul className="mt-3 divide-y divide-[var(--line)]">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-center justify-between py-2.5">
                      <span lang={l.lang}>{l.name}</span>
                      <span className="text-sm text-[var(--soft)]">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto w-full max-w-6xl px-6 pb-28">
          <FadeIn>
            <div className="flex flex-col items-start gap-6 border-t border-[var(--line)] pt-14">
              <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                Got a project, an idea, or{" "}
                <span className="font-display font-normal italic">just want to say hi?</span>
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <EmailLink email={CONTACT_EMAIL} className={FILLED} icon={MAIL_ICON} />
                <a href={LINKEDIN_URL} {...outside(LINKEDIN_URL)} className={OUTLINED}>
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <SiteFooter
        links={[
          { label: "FEISAR", href: "https://feisar.avicarpio.com" },
          { label: "oncodata.info", href: "https://oncodata.info" },
          { label: "Coming Games", href: "/cominggames" },
          { label: "LinkedIn", href: LINKEDIN_URL },
          { label: "GitHub", href: GITHUB_URL },
        ]}
      />
    </div>
  )
}
