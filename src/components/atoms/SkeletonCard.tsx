import { cn } from '@/lib/utils'

interface SkeletonCardProps {
  featured?: boolean
  className?: string
}

export function SkeletonCard({ featured = false, className }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl overflow-hidden bg-surface-card border border-border',
        featured && 'md:col-span-2',
        className
      )}
      aria-hidden="true"
      role="presentation"
    >
      {/* Image placeholder */}
      <div
        className={cn(
          'w-full skeleton-light',
          featured ? 'h-72' : 'h-52'
        )}
      />
      {/* Content placeholder */}
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full skeleton-light" />
          <div className="h-5 w-20 rounded-full skeleton-light" />
        </div>
        <div className="h-6 w-3/4 rounded-lg skeleton-light" />
        <div className="h-4 w-full rounded skeleton-light" />
        <div className="h-4 w-2/3 rounded skeleton-light" />
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="h-7 w-28 rounded skeleton-light" />
          <div className="h-9 w-24 rounded-xl skeleton-light" />
        </div>
      </div>
    </div>
  )
}
