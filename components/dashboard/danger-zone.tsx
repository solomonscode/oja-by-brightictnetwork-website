'use client'

import { useTransition } from 'react'
import { deleteSite } from '@/app/actions/sites'
import { Button } from '@/components/ui/button'

export function DangerZone({ siteId, siteName }: { siteId: number; siteName: string }) {
  const [pending, startTransition] = useTransition()

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-destructive/30 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading font-semibold">Delete this site</h2>
        <p className="text-sm text-muted-foreground">Removes the site and its products. Past orders stay in your inbox.</p>
      </div>
      <Button
        variant="destructive"
        disabled={pending}
        className="h-9 px-4"
        onClick={() => {
          if (confirm(`Delete ${siteName}? This cannot be undone.`)) startTransition(() => deleteSite(siteId))
        }}
      >
        {pending ? 'Deleting…' : 'Delete site'}
      </Button>
    </section>
  )
}
