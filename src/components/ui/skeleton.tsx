import { cn } from '@/lib/utils'

export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('rounded-md bg-white/[0.06] animate-pulse', className)} {...props} />
}
