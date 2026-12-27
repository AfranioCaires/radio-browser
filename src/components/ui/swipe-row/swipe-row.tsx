import type { ReactNode } from 'react'

import { useHaptics } from '@/features/settings/hooks/use-haptics'
import { cn } from '@/lib/cn'

import { SwipeRemoveButton } from './swipe-remove-button'
import { useSwipeToRemove } from './use-swipe-to-remove'

interface SwipeRowProps {
  removeLabel: string
  onRemove: () => void
  children: ReactNode
}

export function SwipeRow({ removeLabel, onRemove, children }: SwipeRowProps) {
  const { vibrate } = useHaptics()
  const { offset, reveal, isDragging, swipeProps } = useSwipeToRemove(onRemove, vibrate)

  return (
    <li className='group/row relative -mx-4 overflow-x-clip px-4 md:-mx-3 md:px-3'>
      <SwipeRemoveButton
        label={removeLabel}
        reveal={reveal}
        isDragging={isDragging}
        onClick={onRemove}
      />
      <div
        {...swipeProps}
        style={offset ? { translate: `${offset}px` } : undefined}
        className={cn(
          'relative -mx-4 flex h-19 touch-pan-y items-center gap-3.5 rounded-[22px] px-4 after:absolute after:right-4 after:bottom-0 after:left-[86px] after:h-px after:bg-separator group-last/row:after:hidden md:-mx-3 md:h-17 md:rounded-xl md:px-3 md:after:right-3 md:after:left-[74px] md:hover:bg-glass md:hover:after:hidden',
          !isDragging &&
            'transition-[translate] duration-300 ease-drawer motion-reduce:transition-none pointer-coarse:transition-[translate,background-color]',
          offset < 0 && 'bg-glass after:hidden',
        )}
      >
        {children}
      </div>
    </li>
  )
}
