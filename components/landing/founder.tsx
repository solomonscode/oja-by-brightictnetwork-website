import { ExternalLink } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { FOUNDER_LINKEDIN_URL } from '@/lib/brand'
import { cn } from '@/lib/utils'

export function Founder() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-14 md:py-20" aria-labelledby="founder-heading">
      <h2 id="founder-heading" className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
        Why I am building Oja
      </h2>
      <blockquote className="border-l-0 text-pretty text-lg leading-relaxed text-foreground">
        <p>
          I first identified this problem years ago through my work building websites for Nigerian SMEs.
          Many sellers did not need a complicated website. They needed one clear store link that sends
          ready-to-buy customers straight to WhatsApp. I turned that idea into a live prototype, Oja, in
          December 2026.
        </p>
      </blockquote>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col">
          <span className="font-heading text-lg font-semibold">Oluwagbenga Solomon Adeboye</span>
          <span className="text-sm text-muted-foreground">Founder, Bright ICT Network, Lagos, Nigeria</span>
        </div>
        <a
          href={FOUNDER_LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: 'outline' }), 'h-11 gap-2 px-4')}
        >
          Connect on LinkedIn
          <ExternalLink aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
