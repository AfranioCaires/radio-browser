import { ChevronDown, X } from 'lucide-react'

import type { Option } from '@/components/ui/option-picker/option'
import { OptionPicker } from '@/components/ui/option-picker/option-picker'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

interface FilterChipProps {
  title: string
  value: string
  defaultValue: string
  options: Option[]
  onChange: (value: string) => void
  placeholder?: string
  search?: { label: string; emptyMessage: string }
}

export function FilterChip({
  title,
  value,
  defaultValue,
  options,
  onChange,
  placeholder,
  search,
}: FilterChipProps) {
  const { t } = useTranslation()
  const isChanged = value !== defaultValue
  const selected = options.find((option) => option.value === value)?.label ?? value

  return (
    <span
      className={cn(
        'flex h-9 shrink-0 items-center rounded-full bg-glass whitespace-nowrap glass-button outline-offset-2 outline-foreground has-[[aria-expanded]:focus-visible]:outline-2',
        isChanged && 'bg-glass-selected font-medium',
      )}
    >
      <OptionPicker
        title={title}
        options={options}
        value={value}
        onChange={onChange}
        search={search}
        trigger={
          <button
            type='button'
            aria-label={`${title}: ${selected}`}
            className={cn(
              'group relative flex h-full pressable items-center gap-1.5 rounded-full pr-2.5 pl-3.5 outline-none after:absolute after:-inset-1',
              isChanged ? 'pr-0.5' : 'hover:bg-glass aria-expanded:bg-glass',
            )}
          >
            {isChanged ? selected : (placeholder ?? selected)}
            {!isChanged && (
              <ChevronDown className='size-4 transition-transform duration-180 ease-out group-aria-expanded:rotate-180' />
            )}
          </button>
        }
      />
      {isChanged && (
        <button
          type='button'
          aria-label={t('clear', { name: title })}
          onClick={() => onChange(defaultValue)}
          className='relative grid h-full w-[34px] pressable place-items-center rounded-full -outline-offset-2 after:absolute after:inset-x-0 after:-inset-y-1 hover:bg-glass'
        >
          <X className='size-3.5' />
        </button>
      )}
    </span>
  )
}
