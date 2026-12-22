'use client'

import { useActionState } from 'react'
import { updateSite } from '@/app/actions/sites'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Site } from '@/lib/db/schema'
import { formatPhone } from '@/lib/format'
import { ACCENT_COLORS } from '@/lib/site-options'
import { Panel } from './panel'

export function SiteSettingsForm({ site }: { site: Site }) {
  const [state, formAction, pending] = useActionState(updateSite.bind(null, site.id), undefined)

  return (
    <Panel title="Site details" description="What customers see on your page.">
      <form action={formAction} className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="s-name">Business name</Label>
          <Input id="s-name" name="name" defaultValue={site.name} required maxLength={60} className="h-10" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="s-whatsapp">WhatsApp number</Label>
          <Input
            id="s-whatsapp"
            name="whatsapp"
            type="tel"
            defaultValue={formatPhone(site.whatsapp)}
            required
            className="h-10"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <Label htmlFor="s-tagline">Tagline</Label>
          <Input id="s-tagline" name="tagline" defaultValue={site.tagline ?? ''} maxLength={120} className="h-10" />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <Label htmlFor="s-description">About your business</Label>
          <Textarea
            id="s-description"
            name="description"
            defaultValue={site.description ?? ''}
            maxLength={1000}
            rows={4}
            placeholder="Where you're based, delivery areas, opening hours…"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="s-kind">Site type</Label>
          <select
            id="s-kind"
            name="kind"
            defaultValue={site.kind}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="store">Online store</option>
            <option value="website">Business website</option>
          </select>
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Brand colour</legend>
          <div className="flex flex-wrap gap-2">
            {ACCENT_COLORS.map((c) => (
              <label key={c.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="accentColor"
                  value={c.value}
                  defaultChecked={site.accentColor === c.value}
                  className="peer sr-only"
                />
                <span
                  className="block size-9 rounded-full border-2 border-transparent ring-offset-2 ring-offset-card peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
                  style={{ backgroundColor: c.value }}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-end gap-3 md:col-span-2">
          {state?.error && (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}
          {state?.success && (
            <p role="status" className="text-sm text-primary">
              {state.success}
            </p>
          )}
          <Button type="submit" disabled={pending} className="h-10 px-5">
            {pending ? 'Saving…' : 'Save changes'}
          </Button>
        </div>
      </form>
    </Panel>
  )
}
