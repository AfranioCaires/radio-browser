import { ChevronsUpDown } from 'lucide-react'

import type { Option } from '@/components/ui/option-picker/option'
import { OptionPicker } from '@/components/ui/option-picker/option-picker'

import { settingsRowStyles } from './settings-row-styles'

interface SettingsPickerProps {
  label: string
  options: Option[]
  value: string
  onChange: (value: string) => void
  search?: { label: string; emptyMessage: string }
}

export function SettingsPicker({
  label,
  options,
  value,
  onChange,
  search,
}: SettingsPickerProps) {
  const selected = options.find((option) => option.value === value)?.label

  return (
    <div className={settingsRowStyles}>
      <span>{label}</span>
      <OptionPicker
        title={label}
        options={options}
        value={value}
        onChange={onChange}
        search={search}
        trigger={
          <button
            type='button'
            aria-label={`${label}: ${selected}`}
            className='-mr-2 flex h-11 shrink-0 pressable items-center gap-1.5 rounded-[10px] px-2 text-muted-foreground hover:bg-glass'
          >
            {selected}
            <ChevronsUpDown className='size-3.5' />
          </button>
        }
      />
    </div>
  )
}
