import { Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { EARLY_ACCESS_HREF } from '@/lib/brand'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Starter',
    price: '₦0',
    period: null,
    description: 'For trying things out and side hustles.',
    features: ['1 store', 'Up to 20 products', 'WhatsApp orders and enquiries', 'Free Oja store link', '0% commission on WhatsApp orders'],
    featured: false,
  },
  {
    name: 'Business',
    price: '₦4,500',
    period: 'per month',
    description: 'For growing SMEs selling every day.',
    features: [
      'Unlimited products',
      'Order inbox and statuses when launched',
      'Connect your own domain when launched',
      'WhatsApp support',
      '0% commission on WhatsApp orders',
    ],
    featured: true,
  },
]

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-28 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:gap-12 md:py-20">
        <div className="flex max-w-xl flex-col gap-3">
          <h2 id="pricing-heading" className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Simple pricing, in Naira
          </h2>
          <p className="leading-relaxed text-primary-foreground/85">
            Early-access pricing. No payment is taken on this website today.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'flex flex-col gap-6 rounded-2xl p-6',
                plan.featured ? 'bg-accent text-accent-foreground' : 'bg-card text-card-foreground',
              )}
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
                <p className="text-sm">{plan.description}</p>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-sm">{plan.period}</span>}
              </p>
              <ul className="flex flex-col gap-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={EARLY_ACCESS_HREF}
                className={cn(
                  buttonVariants({ variant: plan.featured ? 'default' : 'outline' }),
                  'mt-auto h-12 text-base',
                  plan.featured && 'bg-foreground text-background hover:bg-foreground/90',
                )}
              >
                Join early access
                <span className="sr-only"> for the {plan.name} plan</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
