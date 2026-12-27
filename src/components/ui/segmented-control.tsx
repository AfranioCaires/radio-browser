import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'

interface SegmentedControlProps<Value extends string> {
  label: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  const selectedIndex = options.findIndex((option) => option.value === value)

  return (
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => onChange(next as Value)}
      className='relative grid w-full auto-cols-fr grid-flow-col rounded-full bg-glass p-[3px]'
    >
      <span
        aria-hidden
        className='absolute inset-y-[3px] left-[3px] rounded-full bg-segment shadow-rim transition-transform duration-200 ease-out'
        style={{
          width: `calc((100% - 6px) / ${options.length})`,
          transform: `translateX(${selectedIndex * 100}%)`,
        }}
      />
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          className='relative grid h-9 cursor-pointer place-items-center rounded-full px-2 text-[13px] whitespace-nowrap text-soft select-none data-checked:font-medium data-checked:text-foreground'
        >
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
