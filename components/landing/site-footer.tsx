import { Logo } from '@/components/logo'
import { EARLY_ACCESS_HREF, FOUNDER_LINKEDIN_URL, NAV_LINKS } from '@/lib/brand'

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
        <div className="flex flex-col gap-3">
          <Logo withByline />
          <p className="text-sm text-muted-foreground">Oja by Bright ICT Network. Lagos, Nigeria.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex min-h-11 items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={EARLY_ACCESS_HREF} className="flex min-h-11 items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                Join early access
              </a>
            </li>
            <li>
              <a
                href={FOUNDER_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
        <p className="text-sm text-muted-foreground">&copy; 2026 Bright ICT Network.</p>
      </div>
    </footer>
  )
}
