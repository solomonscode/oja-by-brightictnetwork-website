import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { DangerZone } from '@/components/dashboard/danger-zone'
import { HostingPanel } from '@/components/dashboard/hosting-panel'
import { ProductsPanel } from '@/components/dashboard/products-panel'
import { SiteSettingsForm } from '@/components/dashboard/site-settings-form'
import { StatusPill } from '@/components/dashboard/status-pill'
import { getProductsForSite, getSiteForUser } from '@/lib/queries'
import { requireUser } from '@/lib/session'

export default async function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser()
  const { id } = await params
  const siteId = Number(id)
  if (!Number.isInteger(siteId) || siteId <= 0) notFound()

  const site = await getSiteForUser(user.id, siteId)
  if (!site) notFound()
  const products = await getProductsForSite(user.id, siteId)

  return (
    <>
      <header className="flex flex-col gap-3">
        <Link href="/dashboard" className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Overview
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-3xl font-bold tracking-tight">{site.name}</h1>
          <StatusPill status={site.status === 'live' ? 'live' : 'draft'} />
        </div>
      </header>

      <HostingPanel site={site} />
      {site.kind === 'store' && <ProductsPanel siteId={site.id} products={products} />}
      <SiteSettingsForm site={site} />
      <DangerZone siteId={site.id} siteName={site.name} />
    </>
  )
}
