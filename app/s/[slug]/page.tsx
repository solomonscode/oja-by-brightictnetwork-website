import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin } from 'lucide-react'
import { Storefront } from '@/components/storefront/storefront'
import { getPublicSite } from '@/lib/queries'
import { getSession } from '@/lib/session'

type Props = { params: Promise<{ slug: string }> }

async function loadSite(slug: string) {
  const data = await getPublicSite(slug)
  if (!data) return null
  if (data.site.status === 'live') return { ...data, isPreview: false }
  const session = await getSession()
  if (session?.user.id !== data.site.userId) return null
  return { ...data, isPreview: true }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getPublicSite(slug)
  if (!data || data.site.status !== 'live') return { title: 'Site not found' }
  return {
    title: data.site.name,
    description: data.site.tagline ?? `Order from ${data.site.name} on WhatsApp`,
  }
}

export default async function PublicSitePage({ params }: Props) {
  const { slug } = await params
  const data = await loadSite(slug)
  if (!data) notFound()
  const { site, products, isPreview } = data

  return (
    <div className="min-h-svh bg-background" style={{ ['--brand' as string]: site.accentColor }}>
      {isPreview && (
        <div role="status" className="bg-accent px-4 py-2 text-center text-sm font-medium text-accent-foreground">
          Preview — this site is offline. Publish it from your{' '}
          <Link href={`/dashboard/sites/${site.id}`} className="underline">
            dashboard
          </Link>{' '}
          to accept orders.
        </div>
      )}
      <header className="bg-[var(--brand)] text-primary-foreground">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-12 md:py-16">
          <h1 className="text-balance font-heading text-4xl font-bold tracking-tight md:text-5xl">{site.name}</h1>
          {site.tagline && <p className="max-w-xl text-pretty text-lg leading-relaxed opacity-90">{site.tagline}</p>}
        </div>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-10">
        {site.description && (
          <section aria-labelledby="about-heading" className="flex flex-col gap-2">
            <h2 id="about-heading" className="flex items-center gap-2 font-heading text-lg font-semibold">
              <MapPin className="size-4 text-[var(--brand)]" aria-hidden="true" />
              About us
            </h2>
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{site.description}</p>
          </section>
        )}

        <Storefront
          slug={site.slug}
          kind={site.kind === 'website' ? 'website' : 'store'}
          disabled={isPreview}
          products={products.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description,
            priceNaira: p.priceNaira,
            inStock: p.inStock,
          }))}
        />
      </main>

      <footer className="border-t">
        <p className="mx-auto max-w-4xl px-4 py-6 text-sm text-muted-foreground">
          Powered by{' '}
          <Link href="/" className="font-medium text-foreground hover:underline">
            Oja
          </Link>{' '}
          — launch your own store in minutes.
        </p>
      </footer>
    </div>
  )
}
