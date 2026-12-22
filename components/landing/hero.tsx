import Image from 'next/image'
import { ArrowRight, CheckCheck } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { EARLY_ACCESS_HREF } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-20">
      <div className="flex flex-col gap-6">
        <p className="w-fit rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          Early-access prototype built in Lagos, Nigeria
        </p>
        <h1 className="text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-6xl">
          Your shop online. Your orders on{' '}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">WhatsApp.</span>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-accent md:h-4" />
          </span>
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Oja helps Nigerian SMEs and creators launch a website or store, list products in Naira and
          receive every enquiry and order directly on WhatsApp without hiring a developer.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={EARLY_ACCESS_HREF}
            className={cn(
              buttonVariants(),
              'h-14 w-full gap-2 px-5 text-base font-semibold shadow-md ring-2 ring-accent/80 focus-visible:ring-4 focus-visible:ring-accent sm:w-auto',
            )}
          >
            Join early access
            <ArrowRight aria-hidden="true" />
          </a>
          <a href="#demo" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 w-full px-5 text-base sm:w-auto')}>
            See the demo
          </a>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          No developer needed. Prices in Naira. 0% commission on WhatsApp orders.
        </p>
      </div>

      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border">
          <Image
            src="/images/hero-vendor.webp"
            alt="Illustrative image of a boutique owner holding her phone in front of shelves of ankara fabric"
            fill
            sizes="(min-width: 768px) 50vw, calc(100vw - 2rem)"
            className="object-cover"
          />
        </div>

        <figure className="absolute -bottom-6 left-3 right-3 rounded-2xl border bg-card p-4 shadow-lg md:-left-10 md:right-auto md:w-80">
          <figcaption className="mb-3 flex items-center justify-between gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Demo store order</span>
            <DemoBadge />
          </figcaption>
          <div className="rounded-xl rounded-tl-sm bg-secondary p-3 text-base leading-relaxed text-secondary-foreground">
            <p>{"Hello Adaeze Styles, I'd like to order:"}</p>
            <p className="mt-1">2 × Ankara wrap dress — ₦36,000</p>
            <p>1 × Beaded clutch — ₦9,500</p>
            <p className="mt-1 font-semibold">Total: ₦45,500</p>
          </div>
          <p className="mt-2 flex items-center justify-end gap-1 text-xs text-primary">
            <CheckCheck className="size-4" aria-hidden="true" />
            Opens in the seller&apos;s WhatsApp
          </p>
        </figure>
      </div>
    </section>
  )
}
