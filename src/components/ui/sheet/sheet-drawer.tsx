import { X } from 'lucide-react'
import { Drawer } from 'vaul'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { IconButton } from '../icon-button'
import { CLOSE_BUTTON } from './close-button'
import { DragHandle } from './drag-handle'
import type { SheetProps } from './sheet'
import { SHEET_ACTION, SheetFormHeader } from './sheet-form-header'
import { useDrawerFocus } from './use-drawer-focus'

export function SheetDrawer({
  title,
  open,
  onOpenChange,
  children,
  hidesTitle,
  formId,
}: SheetProps) {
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
          {formId ? (
            <SheetFormHeader
              formId={formId}
              cancel={<Drawer.Close className={SHEET_ACTION}>{t('cancel')}</Drawer.Close>}
              title={<Drawer.Title className='font-semibold'>{title}</Drawer.Title>}
            />
          ) : (
            <header
              className={cn(
                'flex shrink-0 items-center justify-between pt-6 pr-4 pb-3 pl-5',
                hidesTitle && 'h-9 p-0',
              )}
            >
              <Drawer.Title
                className={cn(
                  'text-xl/7 font-semibold tracking-[-0.02em]',
                  hidesTitle && 'sr-only',
                )}
              >
                {title}
              </Drawer.Title>
              <Drawer.Close asChild>
                <IconButton
                  label={t('close')}
                  className={cn(
                    CLOSE_BUTTON,
                    hidesTitle && 'absolute top-4 right-4 z-10',
                  )}
                >
                  <X />
                </IconButton>
              </Drawer.Close>
            </header>
          )}
          <div className='min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(24px+var(--safe-bottom))]'>
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
