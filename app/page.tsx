import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { Problem } from '@/components/landing/problem'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Demo } from '@/components/landing/demo'
import { Features } from '@/components/landing/features'
import { Comparison } from '@/components/landing/comparison'
import { Pricing } from '@/components/landing/pricing'
import { Founder } from '@/components/landing/founder'
import { Faq } from '@/components/landing/faq'
import { EarlyAccess } from '@/components/landing/early-access'
import { SiteFooter } from '@/components/landing/site-footer'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Demo />
        <Features />
        <Comparison />
        <Pricing />
        <Founder />
        <Faq />
        <EarlyAccess />
      </main>
      <SiteFooter />
    </>
  )
}
