import { ListboxPreview as Listbox } from '@base-ui/react/listbox'

import type { Option } from './option'
import { OptionRow } from './option-row'
import { optionItemStyles, optionListStyles } from './option-styles'

interface OptionListProps {
  label: string
  options: Option[]
  value: string
  onChoose: (value: string) => void
}

export function OptionList({ label, options, value, onChoose }: OptionListProps) {
  return (
    <Listbox.Root value={value} onValueChange={(next) => onChoose(next ?? value)}>
      <Listbox.List aria-label={label} className={optionListStyles}>
        {options.map((option) => (
          <Listbox.Item
            key={option.value}
            value={option.value}
            label={option.label}
            className={optionItemStyles}
          >
            <OptionRow option={option} isSelected={option.value === value} />
          </Listbox.Item>
        ))}
      </Listbox.List>
    </Listbox.Root>
  )
}
