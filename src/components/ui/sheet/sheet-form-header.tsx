import type { ReactNode } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

export const SHEET_ACTION =
  'relative h-11 pressable justify-self-start rounded-lg px-2 hover:bg-glass'

interface SheetFormHeaderProps {
  title: ReactNode
  cancel: ReactNode
  formId: string
}

export function SheetFormHeader({ title, cancel, formId }: SheetFormHeaderProps) {
  const { t } = useTranslation()

  return (
    <header className='grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 pt-5 pb-2 md:pt-2.5'>
      {cancel}
      {title}
      <button
        type='submit'
        form={formId}
        className={cn(SHEET_ACTION, 'justify-self-end font-semibold')}
      >
        {t('save')}
      </button>
    </header>
  )
}
