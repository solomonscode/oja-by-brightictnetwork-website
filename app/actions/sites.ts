'use server'

import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { db } from '@/lib/db'
import { products, sites } from '@/lib/db/schema'
import { normalizeNgPhone, slugify } from '@/lib/format'
import { getUserId } from '@/lib/session'
import { ACCENT_COLORS, RESERVED_SLUGS } from '@/lib/site-options'

export type FormState = { error?: string; success?: string } | undefined

const siteFields = z.object({
  name: z.string().trim().min(2, 'Business name is too short').max(60),
  kind: z.enum(['store', 'website']),
  tagline: z.string().trim().max(120).optional().default(''),
  whatsapp: z.string().trim().min(7, 'Enter your WhatsApp number'),
})

async function getOwnedSite(siteId: number, userId: string) {
  const [site] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, siteId), eq(sites.userId, userId)))
    .limit(1)
  return site
}

export async function createSite(_prev: FormState, formData: FormData): Promise<FormState> {
  const userId = await getUserId()
  const parsed = siteFields.safeParse({
    name: formData.get('name'),
    kind: formData.get('kind'),
    tagline: formData.get('tagline') ?? '',
    whatsapp: formData.get('whatsapp'),
  })
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Invalid details' }

  const whatsapp = normalizeNgPhone(parsed.data.whatsapp)
  if (!whatsapp) return { error: 'Enter a valid Nigerian WhatsApp number, e.g. 0803 123 4567' }

  const slug = slugify(String(formData.get('slug') || parsed.data.name))
  if (slug.length < 3) return { error: 'Your web address needs at least 3 letters' }
  if (RESERVED_SLUGS.includes(slug)) return { error: 'That web address is reserved. Try another.' }

  const [taken] = await db.select({ id: sites.id }).from(sites).where(eq(sites.slug, slug)).limit(1)
  if (taken) return { error: `${slug} is already taken. Try another web address.` }

  const [site] = await db
    .insert(sites)
    .values({
      userId,
      name: parsed.data.name,
      kind: parsed.data.kind,
      tagline: parsed.data.tagline || null,
      whatsapp,
      slug,
      accentColor: ACCENT_COLORS[0].value,
    })
    .returning({ id: sites.id })

  revalidatePath('/dashboard')
  redirect(`/dashboard/sites/${site.id}`)
}

export async function updateSite(
  siteId: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const userId = await getUserId()
  const site = await getOwnedSite(siteId, userId)
  if (!site) return { error: 'Site not found' }

  const parsed = siteFields
    .extend({
      description: z.string().trim().max(1000).optional().default(''),
      accentColor: z.enum(ACCENT_COLORS.map((c) => c.value) as [string, ...string[]]),
    })
    .safeParse({
      name: formData.get('name'),
      kind: formData.get('kind'),
      tagline: formData.get('tagline') ?? '',
      whatsapp: formData.get('whatsapp'),
      description: formData.get('description') ?? '',
      accentColor: formData.get('accentColor'),
    })
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Invalid details' }

  const whatsapp = normalizeNgPhone(parsed.data.whatsapp)
  if (!whatsapp) return { error: 'Enter a valid Nigerian WhatsApp number' }

  await db
    .update(sites)
    .set({
      name: parsed.data.name,
      kind: parsed.data.kind,
      tagline: parsed.data.tagline || null,
      description: parsed.data.description || null,
      whatsapp,
      accentColor: parsed.data.accentColor,
    })
    .where(and(eq(sites.id, siteId), eq(sites.userId, userId)))

  revalidatePath(`/dashboard/sites/${siteId}`)
  revalidatePath(`/s/${site.slug}`)
  return { success: 'Changes saved' }
}

export async function setSiteStatus(siteId: number, status: 'live' | 'draft') {
  const userId = await getUserId()
  const site = await getOwnedSite(siteId, userId)
  if (!site) throw new Error('Site not found')
  await db
    .update(sites)
    .set({ status: status === 'live' ? 'live' : 'draft' })
    .where(and(eq(sites.id, siteId), eq(sites.userId, userId)))
  revalidatePath(`/dashboard/sites/${siteId}`)
  revalidatePath('/dashboard')
  revalidatePath(`/s/${site.slug}`)
}

export async function deleteSite(siteId: number) {
  const userId = await getUserId()
  const site = await getOwnedSite(siteId, userId)
  if (!site) throw new Error('Site not found')
  await db.delete(products).where(and(eq(products.siteId, siteId), eq(products.userId, userId)))
  await db.delete(sites).where(and(eq(sites.id, siteId), eq(sites.userId, userId)))
  revalidatePath('/dashboard')
  redirect('/dashboard')
}
