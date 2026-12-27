import type { ReactElement } from 'react'

import { useIsMobile } from '@/hooks/use-is-mobile'

import type { Option } from './option'
import { OptionList } from './option-list'
import { OptionPickerDrawer } from './option-picker-drawer'
import { OptionPickerPopover } from './option-picker-popover'
import { SearchableOptionList } from './searchable-option-list'
import { useOptionPicker } from './use-option-picker'

export interface OptionPickerProps {
  title: string
  options: Option[]
  value: string
  onChange: (value: string) => void
  trigger: ReactElement
  search?: { label: string; emptyMessage: string }
  side?: 'bottom' | 'inline-end'
}

export function OptionPicker({
  title,
  options,
  value,
  onChange,
  trigger,
  search,
  side,
}: OptionPickerProps) {
  const { isOpen, setIsOpen, choose } = useOptionPicker(onChange)
  const Surface = useIsMobile() ? OptionPickerDrawer : OptionPickerPopover

  return (
    <Surface
      title={title}
      trigger={trigger}
      open={isOpen}
      onOpenChange={setIsOpen}
      side={side}
    >
      {search ? (
        <SearchableOptionList
          options={options}
          value={value}
          onChoose={choose}
          {...search}
        />
      ) : (
        <OptionList label={title} options={options} value={value} onChoose={choose} />
      )}
    </Surface>
  )
}
