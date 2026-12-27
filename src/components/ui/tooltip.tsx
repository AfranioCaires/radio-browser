import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'

interface TooltipProps {
  text: string
  disabled?: boolean
  children: ReactElement
}

export function Tooltip({ text, disabled, children }: TooltipProps) {
  return (
    <TooltipPrimitive.Root disabled={disabled}>
      <TooltipPrimitive.Trigger delay={150} render={children} />
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner sideOffset={6} collisionPadding={8} className='z-50'>
          <TooltipPrimitive.Popup className='max-w-80 origin-(--transform-origin) rounded-lg bg-primary px-2.5 py-1.5 text-[13px]/[18px] text-primary-foreground shadow-floating transition-[scale,opacity] duration-150 ease-out data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.97] data-starting-style:opacity-0'>
            {text}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}
