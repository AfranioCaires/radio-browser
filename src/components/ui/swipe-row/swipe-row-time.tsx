import { X } from 'lucide-react'

import { cn } from '@/lib/cn'

import { IconButton } from '../icon-button'

interface SwipeRowTimeProps {
  time: string
  isActive?: boolean
  removeLabel: string
  onRemove: () => void
}

export function SwipeRowTime({
  time,
  isActive = false,
  removeLabel,
  onRemove,
}: SwipeRowTimeProps) {
  return (
    <span className='relative shrink-0 text-right text-[13px] text-muted-foreground tabular-nums md:w-20'>
      <span
        className={cn(
          'pointer-fine:group-hover/row:opacity-0 pointer-fine:group-has-focus-visible/row:opacity-0',
          isActive && 'font-medium text-foreground',
        )}
      >
        {time}
      </span>
      <IconButton
        label={removeLabel}
        onClick={onRemove}
        className='absolute top-1/2 -right-2.5 size-10 -translate-y-1/2 opacity-0 group-hover/row:opacity-100 group-has-focus-visible/row:opacity-100 pointer-coarse:hidden [&_svg]:size-[18px]'
      >
        <X />
      </IconButton>
    </span>
  )
}
