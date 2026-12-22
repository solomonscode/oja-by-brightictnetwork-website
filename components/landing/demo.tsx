'use client'

import { useState } from 'react'
import Image from 'next/image'
import { CheckCheck, Minus, Plus } from 'lucide-react'
import { formatNaira } from '@/lib/format'
import { DemoBadge } from './demo-badge'

const demoProducts = [
  { id: 1, name: 'Ankara wrap dress', price: 18000, image: '/images/demo-ankara-dress.webp', alt: 'Colourful ankara print wrap dress on a hanger' },
  { id: 2, name: 'Beaded clutch', price: 9500, image: '/images/demo-beaded-clutch.webp', alt: 'Handmade coral and gold beaded clutch purse' },
  { id: 3, name: 'Aso-oke gele', price: 12000, image: '/images/demo-gele.webp', alt: 'Folded green and gold aso-oke gele headwrap' },
]

export function Demo() {
  const [cart, setCart] = useState<Record<number, number>>({ 1: 2, 2: 1 })

  const lines = demoProducts.filter((p) => (cart[p.id] ?? 0) > 0)
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0)

  function change(id: number, delta: number) {
    setCart((prev) => ({ ...prev, [id]: Math.max(0, Math.min(9, (prev[id] ?? 0) + delta)) }))
  }

  return (
    <section id="demo" aria-labelledby="demo-heading" className="scroll-mt-28 border-y bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:gap-10 md:py-20">
        <div className="flex max-w-xl flex-col gap-3">
          <h2 id="demo-heading" className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
            See the demo
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            This is a demo store with example products. Change the quantities to see the order message your
            customer would send to you on WhatsApp.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4 rounded-2xl border bg-background p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-xl font-semibold">Adaeze Styles</h3>
              <DemoBadge />
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {demoProducts.map((p) => {
                const qty = cart[p.id] ?? 0
                return (
                  <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border bg-card">
                    <div className="relative aspect-square">
                      <Image
                        src={p.image}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 30vw, calc(100vw - 4rem)"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-3">
                      <div className="flex flex-col">
                        <span className="font-medium">{p.name}</span>
                        <span className="font-heading font-semibold">{formatNaira(p.price)}</span>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-1" role="group" aria-label={`Quantity of ${p.name}`}>
                        <button
                          type="button"
                          onClick={() => change(p.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Remove one ${p.name}`}
                          className="flex size-11 items-center justify-center rounded-lg border hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-medium" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => change(p.id, 1)}
                          aria-label={`Add one ${p.name}`}
                          className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <figure className="flex h-fit flex-col gap-3 rounded-2xl bg-primary p-4 text-primary-foreground md:p-5">
            <figcaption className="flex items-center justify-between gap-2 text-sm">
              <span className="font-medium">Demo order in WhatsApp</span>
              <DemoBadge />
            </figcaption>
            <div className="rounded-xl rounded-tl-sm bg-card p-4 text-sm leading-relaxed text-card-foreground" aria-live="polite">
              {lines.length === 0 ? (
                <p className="text-muted-foreground">Add a product to build the demo order.</p>
              ) : (
                <>
                  <p>{"Hello Adaeze Styles, I'd like to place an order:"}</p>
                  <ul className="mt-2">
                    {lines.map((p) => (
                      <li key={p.id}>
                        {cart[p.id]} × {p.name} — {formatNaira(p.price * cart[p.id])}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-semibold">Total: {formatNaira(total)}</p>
                </>
              )}
            </div>
            <p className="flex items-center gap-1 text-xs text-primary-foreground/80">
              <CheckCheck className="size-4" aria-hidden="true" />
              In a real store, this opens in the seller&apos;s WhatsApp chat. Payment is arranged with the seller.
            </p>
          </figure>
        </div>
      </div>
    </section>
  )
}
