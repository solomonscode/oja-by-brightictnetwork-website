'use client'

import { useActionState, useEffect, useRef, useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { createProduct, deleteProduct, toggleProductStock } from '@/app/actions/products'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Product } from '@/lib/db/schema'
import { formatNaira } from '@/lib/format'
import { Panel } from './panel'

export function ProductsPanel({ siteId, products }: { siteId: number; products: Product[] }) {
  const [state, formAction, pending] = useActionState(createProduct.bind(null, siteId), undefined)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.success) formRef.current?.reset()
  }, [state])

  return (
    <Panel title="Products" description="Prices are in Naira. Customers add these to a cart and send the order to your WhatsApp.">
      {products.length > 0 ? (
        <ul className="flex flex-col divide-y rounded-xl border">
          {products.map((p) => (
            <ProductRow key={p.id} product={p} />
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
          No products yet. Add your first one below.
        </p>
      )}

      <form ref={formRef} action={formAction} className="grid gap-4 rounded-xl bg-secondary p-4 md:grid-cols-[2fr_1fr_auto] md:items-end">
        <div className="flex flex-col gap-2">
          <Label htmlFor="product-name">Product name</Label>
          <Input id="product-name" name="name" required maxLength={80} placeholder="Ankara wrap dress" className="h-10 bg-background" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="product-price">Price (₦)</Label>
          <Input
            id="product-price"
            name="priceNaira"
            required
            inputMode="numeric"
            placeholder="18000"
            className="h-10 bg-background"
          />
        </div>
        <Button type="submit" disabled={pending} className="h-10 px-4">
          {pending ? 'Adding…' : 'Add product'}
        </Button>
        <div className="flex flex-col gap-2 md:col-span-3">
          <Label htmlFor="product-description">
            Short description <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="product-description"
            name="description"
            maxLength={300}
            placeholder="Sizes 8–18, ready in 3 days"
            className="h-10 bg-background"
          />
        </div>
        {state?.error && (
          <p role="alert" className="text-sm text-destructive md:col-span-3">
            {state.error}
          </p>
        )}
        {state?.success && (
          <p role="status" className="text-sm text-primary md:col-span-3">
            {state.success}
          </p>
        )}
      </form>
    </Panel>
  )
}

function ProductRow({ product }: { product: Product }) {
  const [pending, startTransition] = useTransition()

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 p-4" aria-busy={pending}>
      <div className="flex min-w-0 flex-col">
        <span className={product.inStock ? 'font-medium' : 'font-medium text-muted-foreground line-through'}>
          {product.name}
        </span>
        {product.description && <span className="truncate text-sm text-muted-foreground">{product.description}</span>}
      </div>
      <div className="flex items-center gap-2">
        <span className="font-heading font-semibold">{formatNaira(product.priceNaira)}</span>
        <Button
          variant="outline"
          size="sm"
          disabled={pending}
          onClick={() => startTransition(() => toggleProductStock(product.id))}
        >
          {product.inStock ? 'Mark sold out' : 'Back in stock'}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={pending}
          aria-label={`Delete ${product.name}`}
          onClick={() => {
            if (confirm(`Delete ${product.name}?`)) startTransition(() => deleteProduct(product.id))
          }}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
    </li>
  )
}
