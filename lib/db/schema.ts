import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

// --- Better Auth required tables (camelCase columns, do not rename) --------

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- App tables -------------------------------------------------------------

export const sites = pgTable('sites', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  kind: text('kind').notNull().default('store'),
  tagline: text('tagline'),
  description: text('description'),
  whatsapp: text('whatsapp').notNull(),
  accentColor: text('accentColor').notNull().default('#0f7a4a'),
  status: text('status').notNull().default('draft'),
  customDomain: text('customDomain'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  siteId: integer('siteId').notNull(),
  userId: text('userId').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  priceNaira: integer('priceNaira').notNull(),
  inStock: boolean('inStock').notNull().default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export type OrderItem = {
  productId: number
  name: string
  priceNaira: number
  quantity: number
}

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  siteId: integer('siteId').notNull(),
  userId: text('userId').notNull(),
  type: text('type').notNull().default('order'),
  customerName: text('customerName').notNull(),
  customerPhone: text('customerPhone').notNull(),
  message: text('message'),
  items: jsonb('items').$type<OrderItem[]>().notNull().default([]),
  totalNaira: integer('totalNaira').notNull().default(0),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export type Site = typeof sites.$inferSelect
export type Product = typeof products.$inferSelect
export type Order = typeof orders.$inferSelect
