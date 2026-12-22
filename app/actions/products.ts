'use server'

import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { db } from '@/lib/db'
import { products, sites } from '@/lib/db/schema'
import { getUserId } from '@/lib/session'
import type { FormState } from './sites'

const productSchema = z.object({
  name: z.string().trim().min(2, 'Product name is too short').max(80),
  description: z.string().trim().max(300).optional().default(''),
  priceNaira: z.coerce
    .number({ message: 'Enter a price' })
    .int('Price must be a whole number')
    .min(0, 'Price cannot be negative')
    .max(100_000_000, 'Price is too high'),
})

export async function createProduct(
  siteId: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const userId = await getUserId()
  const [site] = await db
    .select({ slug: sites.slug })
    .from(sites)
    .where(and(eq(sites.id, siteId), eq(sites.userId, userId)))
    .limit(1)
  if (!site) return { error: 'Site not found' }

  const parsed = productSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description') ?? '',
    priceNaira: String(formData.get('priceNaira') ?? '').replace(/[,\s₦]/g, ''),
  })
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Invalid product' }

  await db.insert(products).values({
    siteId,
    userId,
    name: parsed.data.name,
    description: parsed.data.description || null,
    priceNaira: parsed.data.priceNaira,
  })

  revalidatePath(`/dashboard/sites/${siteId}`)
  revalidatePath(`/s/${site.slug}`)
  return { success: `${parsed.data.name} added` }
}

export async function toggleProductStock(productId: number) {
  const userId = await getUserId()
  const [product] = await db
    .select()
    .from(products)
    .where(and(eq(products.id, productId), eq(products.userId, userId)))
    .limit(1)
  if (!product) throw new Error('Product not found')
  await db
    .update(products)
    .set({ inStock: !product.inStock })
    .where(and(eq(products.id, productId), eq(products.userId, userId)))
  revalidatePath(`/dashboard/sites/${product.siteId}`)
}

export async function deleteProduct(productId: number) {
  const userId = await getUserId()
  const [product] = await db
    .delete(products)
    .where(and(eq(products.id, productId), eq(products.userId, userId)))
    .returning({ siteId: products.siteId })
  if (product) revalidatePath(`/dashboard/sites/${product.siteId}`)
}
