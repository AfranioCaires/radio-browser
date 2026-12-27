import { cloneElement } from 'react'

import { SheetDrawer } from '../sheet/sheet-drawer'
import type { OptionPickerSurfaceProps } from './option-picker-surface'

export function OptionPickerDrawer({
  title,
  trigger,
  open,
  onOpenChange,
  children,
}: OptionPickerSurfaceProps) {
  return (
    <>
      {cloneElement(trigger as React.ReactElement<React.ComponentProps<'button'>>, {
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        onClick: () => onOpenChange(true),
      })}
      <SheetDrawer title={title} open={open} onOpenChange={onOpenChange}>
        <div className='-mx-2'>{children}</div>
      </SheetDrawer>
    </>
  )
}
