'use client'

import { useState } from 'react'
import { Check, Copy, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { EARLY_ACCESS_WHATSAPP_URL } from '@/lib/brand'
import { normalizeNgPhone } from '@/lib/format'

const channels = ['WhatsApp', 'Instagram', 'TikTok', 'Physical shop', 'Other']

export function EarlyAccess() {
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = new FormData(e.currentTarget)
    const businessName = String(form.get('businessName') ?? '').trim()
    const sells = String(form.get('sells') ?? '').trim()
    const phone = String(form.get('whatsapp') ?? '').trim()
    const where = form.getAll('channels').map(String)

    if (!businessName) {
      setError('Enter your business name.')
      return
    }
    if (!normalizeNgPhone(phone)) {
      setError('Enter a valid Nigerian WhatsApp number, for example 0803 123 4567.')
      return
    }
    if (!sells) {
      setError('Tell us what you sell.')
      return
    }

    const text = [
      'Hello, I want early access to Oja.',
      `Business name: ${businessName}`,
      `I sell: ${sells}`,
      `My WhatsApp number: ${phone}`,
      `I currently sell through: ${where.join(', ')}`,
    ].join('\n')
    const whatsappUrl = `${EARLY_ACCESS_WHATSAPP_URL}?text=${encodeURIComponent(text)}`

    setMessage(text)
    setCopied(false)
    setCopyError(false)
    void copy(text)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="early-access" aria-labelledby="early-access-heading" className="mx-auto flex max-w-3xl scroll-mt-28 flex-col gap-8 px-4 py-14 md:py-20">
      <div className="flex flex-col gap-3">
        <h2 id="early-access-heading" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Join early access
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Tell us what you sell. We will contact you on WhatsApp when setup opens for your business.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-2xl border bg-card p-5 md:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ea-business">Business name</Label>
            <Input id="ea-business" name="businessName" required maxLength={80} autoComplete="organization" className="h-11 text-base md:text-sm" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ea-whatsapp">Your WhatsApp number</Label>
            <Input
              id="ea-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              required
              placeholder="0803 123 4567"
              autoComplete="tel"
              className="h-11 text-base md:text-sm"
            />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <Label htmlFor="ea-sells">What do you sell?</Label>
            <Input
              id="ea-sells"
              name="sells"
              required
              maxLength={120}
              placeholder="For example: ankara dresses, cakes, skincare"
              className="h-11 text-base md:text-sm"
            />
          </div>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-medium">Where do you sell now?</legend>
          <div className="flex flex-wrap gap-2">
            {channels.map((c) => (
              <label
                key={c}
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border bg-background px-4 text-sm has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
              >
                <input type="checkbox" name="channels" value={c} className="size-4 accent-primary" />
                {c}
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" className="h-12 gap-2 text-base">
          <MessageCircle aria-hidden="true" />
          Request early access on WhatsApp
        </Button>
      </form>

      {message && (
        <div role="status" className="flex flex-col gap-4 rounded-2xl border-2 border-primary bg-card p-5">
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-lg font-semibold">Send this message in WhatsApp</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Nothing has been sent yet. If WhatsApp did not open, use the button below. Paste this message into
              the chat and tap send to complete your request.
            </p>
          </div>
          <pre className="whitespace-pre-wrap break-words rounded-xl bg-secondary p-4 font-sans text-sm leading-relaxed text-secondary-foreground">
            {message}
          </pre>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => copy(message)} className="h-11 gap-2 px-4">
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy message'}
            </Button>
            <a
              href={`${EARLY_ACCESS_WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-medium text-whatsapp-foreground hover:opacity-90"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Open WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          {copyError && (
            <p role="alert" className="text-sm text-destructive">
              Could not copy automatically. Select and copy the message above.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
