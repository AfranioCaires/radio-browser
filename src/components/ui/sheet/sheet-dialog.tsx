import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { IconButton } from '../icon-button'
import { CLOSE_BUTTON } from './close-button'
import { useOverlayContainer } from './overlay-container'
import type { SheetProps } from './sheet'
import { SHEET_ACTION, SheetFormHeader } from './sheet-form-header'

export function SheetDialog({
  title,
  open,
  onOpenChange,
  children,
  wide,
  hidesTitle,
  formId,
}: SheetProps) {
  const { t } = useTranslation()
  const container = useOverlayContainer((state) => state.container)

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={container ?? undefined}>
        <Dialog.Backdrop
          forceRender
          className='fixed inset-0 z-40 bg-scrim transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0'
        />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-40 flex max-h-[calc(100dvh-80px)] w-[420px] max-w-[calc(100vw-32px)] -translate-1/2 flex-col rounded-[20px] border border-border bg-surface shadow-floating transition-[scale,opacity] duration-200 ease-out data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0',
            wide && 'w-[520px]',
          )}
        >
          {formId ? (
            <SheetFormHeader
              formId={formId}
              cancel={<Dialog.Close className={SHEET_ACTION}>{t('cancel')}</Dialog.Close>}
              title={<Dialog.Title className='font-semibold'>{title}</Dialog.Title>}
            />
          ) : (
            <header
              className={cn(
                'flex shrink-0 items-center justify-between py-4 pr-4 pl-5',
                hidesTitle && 'h-9 p-0',
              )}
            >
              <Dialog.Title
                className={cn(
                  'text-xl/7 font-semibold tracking-[-0.02em]',
                  hidesTitle && 'sr-only',
                )}
              >
                {title}
              </Dialog.Title>
              <Dialog.Close
                render={
                  <IconButton
                    label={t('close')}
                    className={cn(
                      CLOSE_BUTTON,
                      hidesTitle && 'absolute top-4 right-4 z-10',
                    )}
                  />
                }
              >
                <X />
              </Dialog.Close>
            </header>
          )}
          <div className='min-h-0 overflow-y-auto overscroll-contain px-5 pb-5'>
            {children}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
