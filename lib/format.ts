export function formatNaira(amount: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Normalises Nigerian numbers like 0803..., +234 803..., 234803... to 2348030000000. */
export function normalizeNgPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  let normalized = digits
  if (digits.startsWith('0') && digits.length === 11) normalized = `234${digits.slice(1)}`
  else if (digits.length === 10 && /^[789]/.test(digits)) normalized = `234${digits}`
  if (!/^234[789]\d{9}$/.test(normalized)) return null
  return normalized
}

export function formatPhone(normalized: string) {
  if (!normalized.startsWith('234')) return normalized
  const local = normalized.slice(3)
  return `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}

export function whatsappLink(phone: string, text: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
}

export function timeAgo(date: Date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}
