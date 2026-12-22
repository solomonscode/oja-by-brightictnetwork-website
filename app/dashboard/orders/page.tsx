import Link from 'next/link'
import { OrderList } from '@/components/dashboard/order-list'
import { getOrdersForUser } from '@/lib/queries'
import { requireUser } from '@/lib/session'
import { ORDER_STATUSES, type OrderStatus } from '@/lib/site-options'
import { cn } from '@/lib/utils'

export const metadata = { title: 'Orders & enquiries — Oja' }

const filters: { value: OrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const user = await requireUser()
  const { status: rawStatus } = await searchParams
  const status = ORDER_STATUSES.includes(rawStatus as OrderStatus) ? (rawStatus as OrderStatus) : undefined
  const rows = await getOrdersForUser(user.id, status)

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Orders & enquiries</h1>
        <p className="text-muted-foreground">
          Everything customers send from your sites. Reply on WhatsApp, then update the status.
        </p>
      </header>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = (status ?? 'all') === f.value
          return (
            <Link
              key={f.value}
              href={f.value === 'all' ? '/dashboard/orders' : `/dashboard/orders?status=${f.value}`}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'rounded-full border px-3 py-1 text-sm font-medium',
                active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
              )}
            >
              {f.label}
            </Link>
          )
        })}
      </nav>

      <OrderList
        rows={rows}
        showControls
        emptyText={status ? 'Nothing here yet.' : 'No orders yet. Share your site link to start receiving them.'}
      />
    </>
  )
}
