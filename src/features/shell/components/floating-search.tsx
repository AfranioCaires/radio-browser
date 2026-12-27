import { cn } from '@/lib/cn'

import { ExpandableSearch } from './expandable-search'

export function FloatingSearch({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      className={cn(
        'relative h-16 w-16 shrink-0 rounded-panel glass-surface transition-[width] duration-400 ease-drawer motion-reduce:transition-none',
        isOpen && 'w-64 xl:w-80',
      )}
    >
      <ExpandableSearch
        buttonClassName='size-full rounded-panel'
        fieldClassName='h-full rounded-panel px-5'
      />
    </div>
  )
}
