import { cn } from '@/lib/utils'

export function DemoBadge({ className, label = 'Demo store' }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground',
        className,
      )}
    >
      {label}
    </span>
  )
}

export function StatusBadge({ status }: { status: 'Prototype' | 'Coming next' }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold',
        status === 'Prototype' ? 'bg-primary text-primary-foreground' : 'border bg-background text-muted-foreground',
      )}
    >
      {status}
    </span>
  )
}
