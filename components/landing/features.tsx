import { CreditCard, Globe, Inbox, MessageCircle, ServerCog, ShoppingBag, Tag } from 'lucide-react'
import { StatusBadge } from './demo-badge'

const features = [
  { icon: ShoppingBag, title: 'Store or simple website', status: 'Prototype', body: 'Sell products with a cart, or run a simple business page that collects enquiries.' },
  { icon: Tag, title: 'Product catalogue with Naira prices', status: 'Prototype', body: 'List what you sell with clear prices in Naira, so customers stop asking “how much?”.' },
  { icon: MessageCircle, title: 'Orders and enquiries to WhatsApp', status: 'Prototype', body: 'Each order opens a pre-filled WhatsApp chat with the items and total.' },
  { icon: ServerCog, title: 'Hosting handled for you', status: 'Included with your store', body: 'Your Oja store link is hosted for you, with no separate hosting account to manage.' },
  { icon: Inbox, title: 'Order inbox and order statuses', status: 'Coming next', body: 'See every order in one place and mark it contacted, completed or cancelled.' },
  { icon: Globe, title: 'Connect your own domain', status: 'Coming next', body: 'Connect a domain you own when this option launches.' },
  { icon: CreditCard, title: 'Online payments', status: 'Coming next', body: 'Let customers pay online. Until then, payment is arranged with you on WhatsApp.' },
] as const

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-28 mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:gap-10 md:py-20">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2 id="features-heading" className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Built for how Nigerian sellers already sell
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          Oja is built specifically for Nigerian sellers who close sales on WhatsApp, not a general global
          website builder adapted later.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, status, body }) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <StatusBadge status={status} />
            </div>
            <h3 className="font-heading text-lg font-semibold">{title}</h3>
            <p className="leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
