import { ChevronDown } from 'lucide-react'

import type { Option } from '@/components/ui/option-picker/option'
import { OptionPicker } from '@/components/ui/option-picker/option-picker'

interface FilterRowProps {
  title: string
  value: string
  options: Option[]
  onChange: (value: string) => void
  search?: { label: string; emptyMessage: string }
}

export function FilterRow({ title, value, options, onChange, search }: FilterRowProps) {
  const selected = options.find((option) => option.value === value)?.label

  return (
    <OptionPicker
      title={title}
      options={options}
      value={value}
      onChange={onChange}
      search={search}
      side='inline-end'
      trigger={
        <button
          type='button'
          aria-label={`${title}: ${selected}`}
          className='relative flex min-h-[52px] w-full items-center justify-between gap-4 px-3.5 text-left -outline-offset-2 not-first:border-t not-first:border-border hover:bg-glass-hover aria-expanded:bg-glass-hover md:min-h-10 md:rounded-xl md:px-3 md:not-first:border-t-0'
        >
          {title}
          <span className='flex min-w-0 items-center gap-1.5 text-soft'>
            <span className='truncate'>{selected}</span>
            <ChevronDown className='size-4 shrink-0 md:-mr-1 md:-rotate-90' />
          </span>
        </button>
      }
    />
  )
}
