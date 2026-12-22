'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Inbox, LayoutGrid, LogOut, Plus } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { cn } from '@/lib/utils'

const links = [
  { href: '/dashboard', label: 'Overview', icon: LayoutGrid },
  { href: '/dashboard/orders', label: 'Orders & enquiries', icon: Inbox },
  { href: '/dashboard/sites/new', label: 'New site', icon: Plus },
]

export function DashboardNav({ userName, userEmail }: { userName: string; userEmail: string }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    await authClient.signOut()
    router.push('/sign-in')
    router.refresh()
  }

  return (
    <aside className="flex flex-col gap-6 border-b bg-primary px-4 py-4 text-primary-foreground md:sticky md:top-0 md:h-svh md:w-64 md:border-b-0 md:border-r md:py-6">
      <div className="flex items-center justify-between">
        <Link href="/dashboard" aria-label="Oja dashboard">
          <Logo inverted />
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleSignOut}
          className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground md:hidden"
          aria-label="Sign out"
        >
          <LogOut />
        </Button>
      </div>
      <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === '/dashboard' ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-accent text-accent-foreground'
                  : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground',
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto hidden flex-col gap-3 border-t border-primary-foreground/20 pt-4 md:flex">
        <div className="flex flex-col">
          <span className="truncate text-sm font-medium">{userName}</span>
          <span className="truncate text-xs text-primary-foreground/70">{userEmail}</span>
        </div>
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className="justify-start gap-2 px-3 text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          <LogOut aria-hidden="true" />
          Sign out
        </Button>
      </div>
    </aside>
  )
}
