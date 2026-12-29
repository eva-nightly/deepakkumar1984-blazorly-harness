import { cn } from '@/lib/utils';

// @uxid src/Blazorly.Harness.App/src/components/ui/skeleton::Skeleton
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse rounded-lg bg-neutral-100', className)} {...props} />;
}
