import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Do I need a developer?', a: 'No. Oja is being built so a seller can set up a store without writing code.' },
  {
    q: 'How do orders work?',
    a: 'A customer opens your Oja link, chooses products and taps order. The order details open in a WhatsApp chat with you.',
  },
  {
    q: 'Do customers pay on Oja?',
    a: 'In the prototype, payment is arranged directly with the seller on WhatsApp. Online payments are coming next.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Own-domain connection is planned for the Business plan. Early-access sellers will start with a free Oja store link.',
  },
  {
    q: 'What does the free plan include?',
    a: 'One store, up to 20 products, WhatsApp orders and enquiries, and 0% commission on WhatsApp orders.',
  },
  {
    q: 'When can I start?',
    a: 'Join early access and we will contact you on WhatsApp when your store setup is ready.',
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 border-y bg-card">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-14 md:py-20">
        <h2 id="faq-heading" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="flex flex-col divide-y rounded-2xl border bg-background">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-sm px-5 py-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <h3 className="text-base">{f.q}</h3>
                <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
