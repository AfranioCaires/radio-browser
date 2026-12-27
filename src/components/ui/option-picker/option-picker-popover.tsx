import { Popover } from '@base-ui/react/popover'

import { useOverlayContainer } from '../sheet/overlay-container'
import type { OptionPickerSurfaceProps } from './option-picker-surface'

export function OptionPickerPopover({
  title,
  trigger,
  open,
  onOpenChange,
  children,
  side = 'bottom',
}: OptionPickerSurfaceProps) {
  const container = useOverlayContainer((state) => state.container)

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger render={trigger} />
      <Popover.Portal container={container ?? undefined}>
        <Popover.Positioner
          side={side}
          align='start'
          sideOffset={8}
          collisionPadding={8}
          className='z-50'
        >
          <Popover.Popup
            aria-label={title}
            className='w-[248px] origin-(--transform-origin) rounded-panel glass-surface p-1.5 transition-[scale,opacity] duration-180 ease-out glass-menu outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.97] data-starting-style:opacity-0'
          >
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
