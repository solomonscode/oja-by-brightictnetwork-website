import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import type { Site } from '@/lib/db/schema'
import { StatusPill } from './status-pill'

export function SiteCard({ site }: { site: Site }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-xl font-heading text-lg font-bold text-primary-foreground"
            style={{ backgroundColor: site.accentColor }}
          >
            {site.name.charAt(0).toUpperCase()}
          </span>
          <div className="flex flex-col">
            <span className="font-heading font-semibold">{site.name}</span>
            <span className="text-xs text-muted-foreground">
              {site.kind === 'store' ? 'Online store · Free Oja store link' : 'Website · Free Oja link'}
            </span>
          </div>
        </div>
        <StatusPill status={site.status === 'live' ? 'live' : 'draft'} />
      </div>
      <div className="flex items-center gap-4 text-sm">
        <Link href={`/dashboard/sites/${site.id}`} className="font-medium text-primary hover:underline">
          Manage
        </Link>
        <Link
          href={`/s/${site.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
        >
          View site
          <ExternalLink className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in new tab)</span>
        </Link>
      </div>
    </div>
  )
}
