import Link from 'next/link'
import { Logo } from '@/components/logo'
import { buttonVariants } from '@/components/ui/button'
import { EARLY_ACCESS_HREF, NAV_LINKS } from '@/lib/brand'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4">
        <Link
          href="/"
          aria-label="Oja by Bright ICT Network, home"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Logo withByline />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={EARLY_ACCESS_HREF}
          className={cn(buttonVariants({ size: 'lg' }), 'h-11 gap-1 px-3 text-xs sm:px-4 sm:text-sm')}
        >
          Join early access
        </a>
      </div>
      <nav aria-label="Main" className="border-t md:hidden">
        <ul className="mx-auto flex max-w-6xl justify-between gap-2 overflow-x-auto px-2 text-sm">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="flex min-h-11 items-center whitespace-nowrap rounded-sm px-2 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
