'use client'

import { useTransition } from 'react'
import { updateOrderStatus } from '@/app/actions/orders'
import { ORDER_STATUSES, type OrderStatus } from '@/lib/site-options'

const labels: Record<OrderStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function OrderStatusControl({ orderId, status }: { orderId: number; status: string }) {
  const [pending, startTransition] = useTransition()

  return (
    <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <span>Status</span>
      <select
        defaultValue={status}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as OrderStatus
          startTransition(() => updateOrderStatus(orderId, next))
        }}
        className="h-8 rounded-lg border bg-background px-2 text-sm text-foreground disabled:opacity-50"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>
            {labels[s]}
          </option>
        ))}
      </select>
      {pending && <span aria-live="polite">Saving…</span>}
    </label>
  )
}
