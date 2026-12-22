'use client'

import { useState, useTransition } from 'react'
import { MessageCircle } from 'lucide-react'
import { submitPublicOrder } from '@/app/actions/orders'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SentConfirmation, type SentResult } from './sent-confirmation'

export function CheckoutForm({
  slug,
  type,
  items = [],
  disabled,
  onSent,
}: {
  slug: string
  type: 'order' | 'enquiry'
  items?: { productId: number; quantity: number }[]
  disabled: boolean
  onSent?: (result: SentResult) => void
}) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState<SentResult | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = new FormData(e.currentTarget)
    const formEl = e.currentTarget
    startTransition(async () => {
      const result = await submitPublicOrder({
        slug,
        type,
        items,
        customerName: String(form.get('customerName') ?? ''),
        customerPhone: String(form.get('customerPhone') ?? ''),
        message: String(form.get('message') ?? ''),
      })
      if (!result.ok) {
        setError(result.error)
        return
      }
      const next = { reference: result.reference, url: result.whatsappUrl }
      formEl.reset()
      if (onSent) onSent(next)
      else setSent(next)
      window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer')
    })
  }

  if (sent) {
    return <SentConfirmation type={type} sent={sent} onReset={() => setSent(null)} />
  }

  const id = (name: string) => `${type}-${name}`

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id('name')}>Your name</Label>
        <Input id={id('name')} name="customerName" required maxLength={80} autoComplete="name" className="h-10" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id('phone')}>Phone number</Label>
        <Input
          id={id('phone')}
          name="customerPhone"
          type="tel"
          inputMode="tel"
          required
          placeholder="0803 123 4567"
          autoComplete="tel"
          className="h-10"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id('message')}>
          {type === 'order' ? 'Delivery address or note' : 'How can we help?'}
          {type === 'order' && <span className="font-normal text-muted-foreground"> (optional)</span>}
        </Label>
        <Textarea
          id={id('message')}
          name="message"
          maxLength={500}
          rows={3}
          required={type === 'enquiry'}
          placeholder={type === 'order' ? 'e.g. Deliver to Lekki Phase 1' : 'Ask about prices, bookings, delivery…'}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending || disabled}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 font-medium text-whatsapp-foreground hover:opacity-90 disabled:opacity-50"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {pending ? 'Sending…' : type === 'order' ? 'Send order on WhatsApp' : 'Send on WhatsApp'}
      </button>
      {disabled && <p className="text-xs text-muted-foreground">Ordering is disabled in preview.</p>}
    </form>
  )
}
