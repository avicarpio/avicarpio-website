/**
 * An email address Cloudflare leaves alone. Its "email obfuscation" rewrites addresses in the served HTML, React then finds
 * a page it did not write and builds all of it again. The two comments are Cloudflare's own way to say "not this one".
 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")

export function EmailLink({ email, label = email, className = "", icon = "" }: { email: string; label?: string; className?: string; icon?: string }) {
  return (
    <span
      className="contents"
      dangerouslySetInnerHTML={{
        __html: `<!--email_off--><a href="mailto:${esc(email)}" class="${esc(className)}">${icon}${esc(label)}</a><!--/email_off-->`,
      }}
    />
  )
}

export const MAIL_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>'
