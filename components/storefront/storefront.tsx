'use client'

import { useMemo, useState } from 'react'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { CheckoutForm } from './checkout-form'
import { SentConfirmation, type SentResult } from './sent-confirmation'
import { formatNaira } from '@/lib/format'

export type PublicProduct = {
  id: number
  name: string
  description: string | null
  priceNaira: number
  inStock: boolean
}

export function Storefront({
  slug,
  kind,
  products,
  disabled,
}: {
  slug: string
  kind: 'store' | 'website'
  products: PublicProduct[]
  disabled: boolean
}) {
  const [cart, setCart] = useState<Record<number, number>>({})
  const [confirmation, setConfirmation] = useState<SentResult | null>(null)

  const lines = useMemo(
    () =>
      products
        .filter((p) => (cart[p.id] ?? 0) > 0)
        .map((p) => ({ product: p, quantity: cart[p.id] })),
    [products, cart],
  )
  const total = lines.reduce((sum, l) => sum + l.product.priceNaira * l.quantity, 0)

  function change(id: number, delta: number) {
    setCart((prev) => {
      const next = Math.max(0, Math.min(50, (prev[id] ?? 0) + delta))
      return { ...prev, [id]: next }
    })
  }

  if (kind === 'website' || products.length === 0) {
    return (
      <section aria-labelledby="contact-heading" className="flex flex-col gap-4">
        <h2 id="contact-heading" className="font-heading text-2xl font-bold">
          Send us a message
        </h2>
        <CheckoutForm slug={slug} type="enquiry" disabled={disabled} />
      </section>
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_320px]">
      <section aria-labelledby="products-heading" className="flex flex-col gap-4">
        <h2 id="products-heading" className="font-heading text-2xl font-bold">
          Products
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {products.map((p) => {
            const qty = cart[p.id] ?? 0
            return (
              <li key={p.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium">{p.name}</h3>
                  {p.description && <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <span className="font-heading text-lg font-semibold">{formatNaira(p.priceNaira)}</span>
                  {!p.inStock ? (
                    <span className="text-sm text-muted-foreground">Sold out</span>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => change(p.id, 1)}
                      className="h-9 rounded-lg bg-[var(--brand)] px-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      Add
                    </button>
                  ) : (
                    <div className="flex items-center gap-1" role="group" aria-label={`Quantity of ${p.name}`}>
                      <button
                        type="button"
                        onClick={() => change(p.id, -1)}
                        aria-label="Decrease"
                        className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center font-medium" aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => change(p.id, 1)}
                        aria-label="Increase"
                        className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <aside aria-labelledby="cart-heading" className="flex h-fit flex-col gap-4 rounded-2xl border bg-card p-5 md:sticky md:top-6">
        <h2 id="cart-heading" className="flex items-center gap-2 font-heading text-lg font-semibold">
          <ShoppingBag className="size-5 text-[var(--brand)]" aria-hidden="true" />
          Your order
        </h2>
        {confirmation ? (
          <SentConfirmation type="order" sent={confirmation} onReset={() => setConfirmation(null)} />
        ) : lines.length === 0 ? (
          <p className="text-sm text-muted-foreground">Add items to send your order on WhatsApp.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-1 text-sm">
              {lines.map((l) => (
                <li key={l.product.id} className="flex justify-between gap-2">
                  <span>
                    {l.quantity} × {l.product.name}
                  </span>
                  <span>{formatNaira(l.product.priceNaira * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between border-t pt-3 font-semibold">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </p>
            <CheckoutForm
              slug={slug}
              type="order"
              disabled={disabled}
              items={lines.map((l) => ({ productId: l.product.id, quantity: l.quantity }))}
              onSent={(result) => {
                setCart({})
                setConfirmation(result)
              }}
            />
          </>
        )}
      </aside>
    </div>
  )
}
