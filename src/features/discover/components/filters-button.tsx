import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'

import { OptionPickerDrawer } from '@/components/ui/option-picker/option-picker-drawer'
import { OptionPickerPopover } from '@/components/ui/option-picker/option-picker-popover'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useIsMobile } from '@/hooks/use-is-mobile'
import { cn } from '@/lib/cn'

import { FiltersPanel } from './filters-panel'

export function FiltersButton({ activeCount }: { activeCount: number }) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const Surface = useIsMobile() ? OptionPickerDrawer : OptionPickerPopover

  return (
    <Surface
      title={t('filters')}
      open={isOpen}
      onOpenChange={setIsOpen}
      trigger={
        <button
          type='button'
          aria-label={activeCount ? `${t('filters')}: ${activeCount}` : t('filters')}
          title={t('filters')}
          className={cn(
            'relative flex h-9 shrink-0 pressable items-center gap-1.5 rounded-full bg-glass px-3 tabular-nums glass-button outline-offset-2 after:absolute after:-inset-1 hover:bg-glass-hover aria-expanded:bg-glass-hover',
            activeCount > 0 && 'bg-glass-selected font-medium',
          )}
        >
          <SlidersHorizontal className='size-[18px]' />
          {activeCount > 0 && activeCount}
        </button>
      }
    >
      <FiltersPanel />
    </Surface>
  )
}
