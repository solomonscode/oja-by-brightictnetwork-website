'use client'

import { useActionState, useState } from 'react'
import { Globe, ShoppingBag } from 'lucide-react'
import { createSite } from '@/app/actions/sites'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { slugify } from '@/lib/format'
import { cn } from '@/lib/utils'

const kinds = [
  { value: 'store', label: 'Online store', body: 'Products, cart and WhatsApp checkout', icon: ShoppingBag },
  { value: 'website', label: 'Business website', body: 'About your business plus an enquiry form', icon: Globe },
] as const

export function NewSiteForm() {
  const [state, formAction, pending] = useActionState(createSite, undefined)
  const [kind, setKind] = useState<'store' | 'website'>('store')
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [slugEdited, setSlugEdited] = useState(false)

  const effectiveSlug = slugEdited ? slug : slugify(name)

  return (
    <form action={formAction} className="flex flex-col gap-8 rounded-2xl border bg-card p-6 md:p-8">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-heading text-lg font-semibold">What are you launching?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {kinds.map(({ value, label, body, icon: Icon }) => (
            <label
              key={value}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50',
                kind === value ? 'border-primary bg-secondary' : 'hover:bg-muted',
              )}
            >
              <input
                type="radio"
                name="kind"
                value={value}
                checked={kind === value}
                onChange={() => setKind(value)}
                className="sr-only"
              />
              <Icon className="mt-0.5 size-5 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-0.5">
                <span className="font-medium">{label}</span>
                <span className="text-sm text-muted-foreground">{body}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Business name</Label>
          <Input
            id="name"
            name="name"
            required
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Adaeze Styles"
            className="h-10"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="slug">Store link name</Label>
          <Input
            id="slug"
            name="slug"
            value={effectiveSlug}
            onChange={(e) => {
              setSlugEdited(true)
              setSlug(slugify(e.target.value))
            }}
            placeholder="adaeze-styles"
            aria-describedby="slug-hint"
            className="h-10"
          />
          <p id="slug-hint" className="text-sm text-muted-foreground">
            Free Oja store link: /s/{effectiveSlug || 'your-store'}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="whatsapp">WhatsApp number for orders</Label>
          <Input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            placeholder="0803 123 4567"
            autoComplete="tel"
            className="h-10"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="tagline">
            Tagline <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="tagline"
            name="tagline"
            maxLength={120}
            placeholder="Handmade ankara for every occasion"
            className="h-10"
          />
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={pending} className="h-11 px-6 text-base">
          {pending ? 'Creating…' : 'Create site'}
        </Button>
      </div>
    </form>
  )
}
