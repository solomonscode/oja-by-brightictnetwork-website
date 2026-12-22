'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import { ExternalLink, Link2 } from 'lucide-react'
import { setSiteStatus } from '@/app/actions/sites'
import { Button } from '@/components/ui/button'
import type { Site } from '@/lib/db/schema'
import { Panel } from './panel'

export function HostingPanel({ site }: { site: Site }) {
  const [pending, startTransition] = useTransition()
  const live = site.status === 'live'

  return (
    <Panel
      title="Store link & publishing"
      description="Publishing is available in this prototype. Managed hosting and custom-domain connections are coming next."
    >
      <div className="flex flex-col gap-4 rounded-xl bg-secondary p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 font-medium">
            <Link2 className="size-4 text-primary" aria-hidden="true" />
            Free Oja store link
          </span>
          <span className="break-all font-mono text-sm text-muted-foreground">/s/{site.slug}</span>
          <span className="text-sm text-muted-foreground">
            {live ? 'Published on this prototype.' : 'Draft — preview only until you publish.'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/s/${site.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1 rounded-lg border bg-background px-3 text-sm font-medium hover:bg-muted"
          >
            Preview
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in new tab)</span>
          </Link>
          <Button
            disabled={pending}
            variant={live ? 'outline' : 'default'}
            className="h-9 px-4"
            onClick={() => startTransition(() => setSiteStatus(site.id, live ? 'draft' : 'live'))}
          >
            {pending ? 'Updating…' : live ? 'Take offline' : 'Publish site'}
          </Button>
        </div>
      </div>
    </Panel>
  )
}
