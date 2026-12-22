const steps = [
  {
    title: 'Create your store',
    body: 'Add your business name, WhatsApp number and brand colour.',
  },
  {
    title: 'Add products and prices',
    body: 'List what you sell in Naira with photos and short descriptions.',
  },
  {
    title: 'Share your link and receive orders',
    body: 'Post your Oja link on WhatsApp, Instagram or TikTok. Customers choose products and the order opens in your WhatsApp chat.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-28 mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:gap-12 md:py-20">
      <div className="flex max-w-xl flex-col gap-3">
        <h2 id="how-heading" className="text-balance font-heading text-3xl font-bold tracking-tight md:text-4xl">
          How it works
        </h2>
        <p className="leading-relaxed text-muted-foreground">Set up in minutes. If you can send a WhatsApp message, you can run an Oja store.</p>
      </div>
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent font-heading font-bold text-accent-foreground">
              <span className="sr-only">Step </span>
              {i + 1}
            </span>
            <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
