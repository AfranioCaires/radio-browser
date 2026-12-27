import { Menu } from '@base-ui/react/menu'
import { Check, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import type { Option } from '../option-picker/option'
import { menuItemStyles, menuPopupStyles } from './menu-styles'

interface RadioSubmenuProps {
  icon: ReactNode
  title: string
  options: Option[]
  value: string
  onChange: (value: string) => void
}

export function RadioSubmenu({
  icon,
  title,
  options,
  value,
  onChange,
}: RadioSubmenuProps) {
  return (
    <Menu.SubmenuRoot>
      <Menu.SubmenuTrigger className={menuItemStyles}>
        {icon}
        {title}
        <ChevronRight className='-mr-1 ml-auto text-soft' />
      </Menu.SubmenuTrigger>
      <Menu.Portal>
        <Menu.Positioner
          sideOffset={10}
          alignOffset={-6}
          collisionPadding={10}
          className='z-50'
        >
          <Menu.Popup className={cn(menuPopupStyles, 'min-w-48')}>
            <Menu.RadioGroup value={value} onValueChange={onChange}>
              {options.map((option) => (
                <Menu.RadioItem
                  key={option.value}
                  value={option.value}
                  closeOnClick
                  className={cn(menuItemStyles, 'pl-9.5 data-checked:font-medium')}
                >
                  <Menu.RadioItemIndicator className='absolute left-4.5'>
                    <Check />
                  </Menu.RadioItemIndicator>
                  {option.label}
                  {option.detail && (
                    <span className='ml-auto pl-4 text-[13px] text-soft tabular-nums'>
                      {option.detail}
                    </span>
                  )}
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.SubmenuRoot>
  )
}
