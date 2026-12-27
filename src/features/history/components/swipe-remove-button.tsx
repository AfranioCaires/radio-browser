import { Trash2 } from 'lucide-react'
import type { CSSProperties } from 'react'

import { cn } from '@/lib/cn'

interface SwipeRemoveButtonProps {
  label: string
  reveal: number
  isDragging: boolean
  onClick: () => void
}

export function SwipeRemoveButton({
  label,
  reveal,
  isDragging,
  onClick,
}: SwipeRemoveButtonProps) {
  return (
    <button
      type='button'
      aria-label={label}
      onClick={onClick}
      style={{ '--reveal': reveal } as CSSProperties}
      className={cn(
        'absolute top-1/2 right-3.5 grid size-13 translate-x-[calc((1-var(--reveal))*38px)] -translate-y-1/2 scale-(--reveal) place-items-center rounded-full bg-danger-fill text-white opacity-(--reveal) focus-visible:translate-x-0 focus-visible:scale-100 focus-visible:opacity-100 active:brightness-90 pointer-fine:hidden',
        !isDragging &&
          'transition-[translate,opacity,scale] duration-300 ease-drawer motion-reduce:transition-none',
      )}
    >
      <Trash2 className='size-[22px]' />
    </button>
  )
}
