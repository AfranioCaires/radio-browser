import { cn } from '@/lib/cn'

export function StationCardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <div aria-hidden className={cn(featured && 'col-span-2 row-span-2')}>
      <div className='aspect-square animate-breathe rounded-xl bg-muted' />
      <div className='mt-4 mb-6 h-3 w-7/10 rounded-sm bg-muted' />
    </div>
  )
}
