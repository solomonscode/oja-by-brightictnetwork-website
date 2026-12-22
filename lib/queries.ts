import 'server-only'
import { and, asc, desc, eq, gte, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { orders, products, sites } from '@/lib/db/schema'
import type { OrderStatus } from '@/lib/site-options'

export async function getSitesForUser(userId: string) {
  return db.select().from(sites).where(eq(sites.userId, userId)).orderBy(desc(sites.createdAt))
}

export async function getSiteForUser(userId: string, siteId: number) {
  const [site] = await db
    .select()
    .from(sites)
    .where(and(eq(sites.id, siteId), eq(sites.userId, userId)))
    .limit(1)
  return site
}

export async function getProductsForSite(userId: string, siteId: number) {
  return db
    .select()
    .from(products)
    .where(and(eq(products.siteId, siteId), eq(products.userId, userId)))
    .orderBy(asc(products.createdAt))
}

export async function getOrdersForUser(userId: string, status?: OrderStatus, limit = 100) {
  return db
    .select({
      order: orders,
      siteName: sites.name,
    })
    .from(orders)
    .leftJoin(sites, eq(sites.id, orders.siteId))
    .where(status ? and(eq(orders.userId, userId), eq(orders.status, status)) : eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))
    .limit(limit)
}

export async function getDashboardStats(userId: string) {
  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)

  const [row] = await db
    .select({
      newCount: sql<number>`count(*) filter (where ${orders.status} = 'new')`.mapWith(Number),
      monthOrders: sql<number>`count(*) filter (where ${orders.type} = 'order')`.mapWith(Number),
      monthValue: sql<number>`coalesce(sum(${orders.totalNaira}) filter (where ${orders.status} <> 'cancelled'), 0)`.mapWith(Number),
    })
    .from(orders)
    .where(and(eq(orders.userId, userId), gte(orders.createdAt, monthStart)))

  return row ?? { newCount: 0, monthOrders: 0, monthValue: 0 }
}

export async function getPublicSite(slug: string) {
  const [site] = await db.select().from(sites).where(eq(sites.slug, slug)).limit(1)
  if (!site) return null
  const items = await db
    .select()
    .from(products)
    .where(eq(products.siteId, site.id))
    .orderBy(asc(products.createdAt))
  return { site, products: items }
}
