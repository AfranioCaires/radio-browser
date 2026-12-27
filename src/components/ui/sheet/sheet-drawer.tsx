import { Drawer } from '@base-ui/react/drawer'
import { X } from 'lucide-react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { IconButton } from '../icon-button'
import { DragHandle } from './drag-handle'
import type { SheetProps } from './sheet'

export function SheetDrawer({ title, open, onOpenChange, children }: SheetProps) {
  const { t } = useTranslation()

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Backdrop
          forceRender
          className='fixed inset-0 z-40 bg-scrim opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-400 ease-drawer data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0'
        />
        <Drawer.Viewport className='fixed inset-0 z-40 flex items-end'>
          <Drawer.Popup className='relative -mb-20 flex max-h-[calc(88dvh+80px)] w-full translate-y-(--drawer-swipe-movement-y) flex-col rounded-t-[20px] border-t border-border bg-surface pb-20 shadow-floating transition-transform duration-500 ease-drawer data-ending-style:translate-y-full data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:translate-y-full data-swiping:duration-0'>
            <DragHandle />
            <header className='flex shrink-0 items-center justify-between pt-5 pr-2.5 pb-2 pl-5'>
              <Drawer.Title className='text-xl/7 font-semibold tracking-[-0.02em]'>
                {title}
              </Drawer.Title>
              <Drawer.Close render={<IconButton label={t('close')} />}>
                <X />
              </Drawer.Close>
            </header>
            <Drawer.Content className='min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(24px+var(--safe-bottom))]'>
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
