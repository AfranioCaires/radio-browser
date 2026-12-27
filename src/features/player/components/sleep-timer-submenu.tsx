import { Menu } from '@base-ui/react/menu'
import { Check, ChevronRight, Timer } from 'lucide-react'

import { menuItemStyles, menuPopupStyles } from '@/components/ui/menu/menu-styles'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useSleepTimer } from '../hooks/use-sleep-timer'

export function SleepTimerSubmenu() {
  const { t } = useTranslation()
  const { minutes, options, choose } = useSleepTimer()

  return (
    <Menu.SubmenuRoot>
      <Menu.SubmenuTrigger className={menuItemStyles}>
        <Timer />
        {t('sleepTimer')}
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
            <Menu.RadioGroup value={String(minutes)} onValueChange={choose}>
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
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.SubmenuRoot>
  )
}
