import { cn } from "@/lib/utils"

/** Comes up softly as it scrolls into view. All of it is CSS (globals.css): with no script, an older browser or reduced motion, it is simply there. */
export function FadeIn({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("reveal", className)} style={delay ? ({ "--delay": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  )
}

/** The same, for what is on screen when the page opens: it plays once, by time. */
export function Rise({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("rise", className)} style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
