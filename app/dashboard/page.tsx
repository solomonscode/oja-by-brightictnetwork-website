import Link from 'next/link'
import { Plus } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { OrderList } from '@/components/dashboard/order-list'
import { SiteCard } from '@/components/dashboard/site-card'
import { formatNaira } from '@/lib/format'
import { getDashboardStats, getOrdersForUser, getSitesForUser } from '@/lib/queries'
import { requireUser } from '@/lib/session'
import { cn } from '@/lib/utils'

export const metadata = { title: 'Dashboard — Oja' }

export default async function DashboardPage() {
  const user = await requireUser()
  const [sites, stats, recent] = await Promise.all([
    getSitesForUser(user.id),
    getDashboardStats(user.id),
    getOrdersForUser(user.id, undefined, 5),
  ])

  const firstName = user.name.split(' ')[0]

  if (sites.length === 0) {
    return (
      <section className="flex flex-col items-start gap-6 rounded-3xl border bg-card p-8 md:p-12">
        <h1 className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Welcome, {firstName}. Let&apos;s launch your first site.
        </h1>
        <p className="max-w-lg leading-relaxed text-muted-foreground">
          Set up in minutes. Pick a business name, add your WhatsApp number, and share your free Oja store link.
        </p>
        <Link href="/dashboard/sites/new" className={cn(buttonVariants(), 'h-11 gap-2 px-5 text-base')}>
          <Plus aria-hidden="true" />
          Create your site
        </Link>
      </section>
    )
  }

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-3xl font-bold tracking-tight">Good to see you, {firstName}</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening this month.</p>
        </div>
        <Link href="/dashboard/sites/new" className={cn(buttonVariants({ variant: 'outline' }), 'h-10 gap-2 px-4')}>
          <Plus aria-hidden="true" />
          New site
        </Link>
      </header>

      <dl className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1 rounded-2xl bg-accent p-5 text-accent-foreground">
          <dt className="text-sm font-medium">Needs a reply</dt>
          <dd className="font-heading text-3xl font-bold">{stats.newCount}</dd>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl border bg-card p-5">
          <dt className="text-sm text-muted-foreground">Orders this month</dt>
          <dd className="font-heading text-3xl font-bold">{stats.monthOrders}</dd>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl border bg-card p-5">
          <dt className="text-sm text-muted-foreground">Order value this month</dt>
          <dd className="font-heading text-3xl font-bold">{formatNaira(stats.monthValue)}</dd>
        </div>
      </dl>

      <section className="flex flex-col gap-4" aria-labelledby="recent-heading">
        <div className="flex items-center justify-between">
          <h2 id="recent-heading" className="font-heading text-xl font-semibold">
            Latest orders & enquiries
          </h2>
          <Link href="/dashboard/orders" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        <OrderList rows={recent} emptyText="No orders yet. Share your site link to start receiving them." />
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="sites-heading">
        <h2 id="sites-heading" className="font-heading text-xl font-semibold">
          Your sites
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sites.map((site) => (
            <SiteCard key={site.id} site={site} />
          ))}
        </div>
      </section>
    </>
  )
}
