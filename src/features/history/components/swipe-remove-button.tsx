import { Trash2 } from 'lucide-react'

import { cn } from '@/lib/cn'

interface SwipeRemoveButtonProps {
  label: string
  isVisible: boolean
  onClick: () => void
}

export function SwipeRemoveButton({ label, isVisible, onClick }: SwipeRemoveButtonProps) {
  return (
    <button
      type='button'
      aria-label={label}
      onClick={onClick}
      className={cn(
        'absolute top-1/2 right-3.5 grid size-13 -translate-y-1/2 scale-75 pressable place-items-center rounded-full bg-danger-fill text-white opacity-0 transition-[opacity,scale] duration-180 focus-visible:scale-100 focus-visible:opacity-100 pointer-fine:hidden',
        isVisible && 'scale-100 opacity-100',
      )}
    >
      <Trash2 className='size-[22px]' />
    </button>
  )
}
