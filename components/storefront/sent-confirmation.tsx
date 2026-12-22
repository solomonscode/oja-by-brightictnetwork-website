import { MessageCircle } from 'lucide-react'

export type SentResult = { reference: string; url: string }

export function SentConfirmation({
  type,
  sent,
  onReset,
}: {
  type: 'order' | 'enquiry'
  sent: SentResult
  onReset: () => void
}) {
  return (
    <div role="status" className="flex flex-col gap-3 rounded-xl bg-secondary p-4 text-sm">
      <p className="font-medium">
        {type === 'order' ? 'Order' : 'Message'} {sent.reference} received.
      </p>
      <p className="leading-relaxed text-muted-foreground">
        WhatsApp should open with your details filled in — just tap send. If it didn&apos;t open:
      </p>
      <a
        href={sent.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 font-medium text-whatsapp-foreground"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Open WhatsApp
        <span className="sr-only">(opens in new tab)</span>
      </a>
      <button type="button" onClick={onReset} className="text-muted-foreground underline">
        {type === 'order' ? 'Start a new order' : 'Send another'}
      </button>
    </div>
  )
}
