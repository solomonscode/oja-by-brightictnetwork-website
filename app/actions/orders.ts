'use server'

import { and, eq, inArray } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db } from '@/lib/db'
import { orders, products, sites, type OrderItem } from '@/lib/db/schema'
import { formatNaira, normalizeNgPhone, whatsappLink } from '@/lib/format'
import { getUserId } from '@/lib/session'
import { ORDER_STATUSES, type OrderStatus } from '@/lib/site-options'

export async function updateOrderStatus(orderId: number, status: OrderStatus) {
  const userId = await getUserId()
  if (!ORDER_STATUSES.includes(status)) throw new Error('Invalid status')
  await db
    .update(orders)
    .set({ status })
    .where(and(eq(orders.id, orderId), eq(orders.userId, userId)))
  revalidatePath('/dashboard/orders')
  revalidatePath('/dashboard')
}

const MAX_QTY_PER_ITEM = 50
const MAX_TOTAL_QTY = 200

const publicOrderSchema = z.object({
  slug: z.string().min(1).max(60),
  type: z.enum(['order', 'enquiry']),
  customerName: z.string().trim().min(2, 'Enter your name').max(80),
  customerPhone: z.string().trim().min(7, 'Enter your phone number').max(20),
  message: z.string().trim().max(500).optional().default(''),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().min(1).max(MAX_QTY_PER_ITEM),
      }),
    )
    .max(50)
    .default([]),
})

export type PublicOrderResult =
  | { ok: true; whatsappUrl: string; reference: string }
  | { ok: false; error: string }

export async function submitPublicOrder(input: unknown): Promise<PublicOrderResult> {
  const parsed = publicOrderSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Please check your details' }
  }
  const data = parsed.data

  const customerPhone = normalizeNgPhone(data.customerPhone)
  if (!customerPhone) return { ok: false, error: 'Enter a valid Nigerian phone number' }

  const [site] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.slug, data.slug), eq(sites.status, 'live')))
    .limit(1)
  if (!site) return { ok: false, error: 'This business is not accepting orders right now' }

  let items: OrderItem[] = []
  if (data.type === 'order') {
    if (data.items.length === 0) return { ok: false, error: 'Your cart is empty' }

    const quantities = new Map<number, number>()
    for (const item of data.items) {
      quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity)
    }
    const totalQty = [...quantities.values()].reduce((a, b) => a + b, 0)
    if (totalQty > MAX_TOTAL_QTY) return { ok: false, error: 'That order is too large to send at once' }
    if ([...quantities.values()].some((q) => q > MAX_QTY_PER_ITEM)) {
      return { ok: false, error: `Maximum ${MAX_QTY_PER_ITEM} of any item per order` }
    }

    const rows = await db
      .select()
      .from(products)
      .where(and(eq(products.siteId, site.id), inArray(products.id, [...quantities.keys()])))

    if (rows.length !== quantities.size || rows.some((p) => !p.inStock)) {
      return { ok: false, error: 'Some items are no longer available. Please refresh.' }
    }

    items = rows.map((p) => ({
      productId: p.id,
      name: p.name,
      priceNaira: p.priceNaira,
      quantity: quantities.get(p.id) ?? 1,
    }))
  } else if (!data.message) {
    return { ok: false, error: 'Tell the business what you need' }
  }

  const totalNaira = items.reduce((sum, i) => sum + i.priceNaira * i.quantity, 0)

  const [order] = await db
    .insert(orders)
    .values({
      siteId: site.id,
      userId: site.userId,
      type: data.type,
      customerName: data.customerName,
      customerPhone,
      message: data.message || null,
      items,
      totalNaira,
    })
    .returning({ id: orders.id })

  const reference = `OJA-${String(order.id).padStart(5, '0')}`
  const lines =
    data.type === 'order'
      ? [
          `Hello ${site.name}, I'd like to place an order (${reference}):`,
          '',
          ...items.map((i) => `• ${i.quantity} × ${i.name} — ${formatNaira(i.priceNaira * i.quantity)}`),
          '',
          `Total: ${formatNaira(totalNaira)}`,
          data.message ? `Note: ${data.message}` : '',
          `Name: ${data.customerName}`,
        ]
      : [`Hello ${site.name}, enquiry ${reference}:`, '', data.message, '', `Name: ${data.customerName}`]

  return {
    ok: true,
    reference,
    whatsappUrl: whatsappLink(site.whatsapp, lines.filter((l, idx, arr) => l !== '' || arr[idx - 1] !== '').join('\n')),
  }
}
