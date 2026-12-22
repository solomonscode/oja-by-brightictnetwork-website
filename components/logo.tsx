import { cn } from '@/lib/utils'

export function Logo({
  className,
  inverted,
  withByline,
}: {
  className?: string
  inverted?: boolean
  withByline?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-heading text-lg font-bold text-accent-foreground"
      >
        O
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-xl font-bold tracking-tight',
            inverted ? 'text-primary-foreground' : 'text-foreground',
          )}
        >
          Oja
        </span>
        {withByline && (
          <span
            className={cn(
              'mt-0.5 whitespace-nowrap text-[10px] font-medium',
              inverted ? 'text-primary-foreground/80' : 'text-muted-foreground',
            )}
          >
            by Bright ICT Network
          </span>
        )}
      </span>
    </span>
  )
}
