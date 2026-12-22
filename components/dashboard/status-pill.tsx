import { cn } from '@/lib/utils'

const styles: Record<string, string> = {
  live: 'bg-primary text-primary-foreground',
  draft: 'bg-muted text-muted-foreground',
  new: 'bg-accent text-accent-foreground',
  contacted: 'bg-secondary text-secondary-foreground border',
  completed: 'bg-primary text-primary-foreground',
  cancelled: 'bg-muted text-muted-foreground line-through',
}

const labels: Record<string, string> = {
  live: 'Live',
  draft: 'Offline',
  new: 'New',
  contacted: 'Contacted',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium', styles[status])}>
      {labels[status] ?? status}
    </span>
  )
}
