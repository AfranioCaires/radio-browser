import type { Option } from './option'

interface OptionHeadingProps {
  options: Option[]
  index: number
}

export function OptionHeading({ options, index }: OptionHeadingProps) {
  const group = options[index]?.group
  if (!group || group === options[index - 1]?.group) return null

  return (
    <div role='presentation' className='pt-3 pb-1 pl-9 text-[13px]/[18px] text-soft'>
      {group}
    </div>
  )
}
