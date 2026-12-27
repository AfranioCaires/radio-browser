import { X } from 'lucide-react'
import { Drawer } from 'vaul'

import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { IconButton } from '../icon-button'
import { DragHandle } from './drag-handle'
import type { SheetProps } from './sheet'
import { useDrawerFocus } from './use-drawer-focus'

export function SheetDrawer({ title, open, onOpenChange, children }: SheetProps) {
  const { t } = useTranslation()
  const focus = useDrawerFocus()

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className='fixed inset-0 z-40 bg-scrim' />
        <Drawer.Content
          aria-describedby={undefined}
          {...focus}
          className='fixed inset-x-0 bottom-0 z-40 flex max-h-[88dvh] flex-col rounded-t-[20px] border-t border-border bg-surface shadow-floating outline-none'
        >
          <DragHandle />
          <header className='flex shrink-0 items-center justify-between pt-5 pr-2.5 pb-2 pl-5'>
            <Drawer.Title className='text-xl/7 font-semibold tracking-[-0.02em]'>
              {title}
            </Drawer.Title>
            <Drawer.Close asChild>
              <IconButton label={t('close')}>
                <X />
              </IconButton>
            </Drawer.Close>
          </header>
          <div className='min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(24px+var(--safe-bottom))]'>
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
