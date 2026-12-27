import { Check } from 'lucide-react'

import type { Option } from './option'

interface OptionRowProps {
  option: Option
  isSelected: boolean
}

export function OptionRow({ option, isSelected }: OptionRowProps) {
  const Icon = isSelected ? Check : option.icon

  return (
    <>
      <span className='size-4'>{Icon && <Icon className='size-4' />}</span>
      <span className='truncate'>{option.label}</span>
      {option.detail && (
        <span className='text-[13px] text-soft tabular-nums'>{option.detail}</span>
      )}
    </>
  )
}
