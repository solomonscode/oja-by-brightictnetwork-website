import { MessageCircle } from 'lucide-react'
import type { Order } from '@/lib/db/schema'
import { formatNaira, formatPhone, timeAgo, whatsappLink } from '@/lib/format'
import { OrderStatusControl } from './order-status-control'
import { StatusPill } from './status-pill'

type Row = { order: Order; siteName: string | null }

export function OrderList({
  rows,
  emptyText,
  showControls = false,
}: {
  rows: Row[]
  emptyText: string
  showControls?: boolean
}) {
  if (rows.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed bg-card p-8 text-center text-sm text-muted-foreground">
        {emptyText}
      </p>
    )
  }

  return (
    <ul className="flex flex-col divide-y overflow-hidden rounded-2xl border bg-card">
      {rows.map(({ order, siteName }) => {
        const reference = `OJA-${String(order.id).padStart(5, '0')}`
        const reply = whatsappLink(
          order.customerPhone,
          `Hi ${order.customerName}, thanks for your ${order.type === 'order' ? 'order' : 'message'} (${reference}) with ${siteName ?? 'us'}. `,
        )
        return (
          <li key={order.id} className="flex flex-col gap-3 p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{order.customerName}</span>
                  <StatusPill status={order.status} />
                  <span className="text-xs text-muted-foreground">
                    {order.type === 'order' ? 'Order' : 'Enquiry'} · {reference}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatPhone(order.customerPhone)} · {siteName ?? 'Deleted site'} · {timeAgo(order.createdAt)}
                </span>
              </div>
              {order.type === 'order' && (
                <span className="font-heading text-lg font-semibold">{formatNaira(order.totalNaira)}</span>
              )}
            </div>

            {order.items.length > 0 && (
              <ul className="flex flex-col gap-0.5 text-sm text-muted-foreground">
                {order.items.map((item) => (
                  <li key={item.productId}>
                    {item.quantity} × {item.name} — {formatNaira(item.priceNaira * item.quantity)}
                  </li>
                ))}
              </ul>
            )}
            {order.message && (
              <p className="rounded-lg bg-secondary p-3 text-sm leading-relaxed text-secondary-foreground">
                {order.message}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={reply}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-2 rounded-lg bg-whatsapp px-3 text-sm font-medium text-whatsapp-foreground hover:opacity-90"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Reply on WhatsApp
                <span className="sr-only">(opens in new tab)</span>
              </a>
              {showControls && <OrderStatusControl orderId={order.id} status={order.status} />}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
