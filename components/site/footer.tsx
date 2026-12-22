import Link from "next/link"

/** The same closing line on every page. */
export function SiteFooter({
  links,
  extra,
}: {
  links: { label: string; href: string }[]
  extra?: React.ReactNode
}) {
  return (
    <footer className="w-full border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-white/60 sm:flex-row">
        <p>© {new Date().getFullYear()} Àlex Vicente Carpio · Congodev</p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {links.map((link) =>
            // a file (the press kit) is a download, not a page
            link.href.startsWith("/") && !/\.\w+$/.test(link.href) ? (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="py-1.5 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="py-1.5 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            )
          )}
          {extra}
        </nav>
      </div>
    </footer>
  )
}
