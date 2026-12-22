export const ACCENT_COLORS = [
  { name: 'Naija green', value: '#0d6b3e' },
  { name: 'Lagos blue', value: '#1d4ed8' },
  { name: 'Palm-oil red', value: '#b42318' },
  { name: 'Kola brown', value: '#8a4b12' },
  { name: 'Ink', value: '#12201a' },
] as const

export const RESERVED_SLUGS = ['www', 'app', 'admin', 'api', 'dashboard', 'oja', 'help', 'support']

export const ORDER_STATUSES = ['new', 'contacted', 'completed', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]
