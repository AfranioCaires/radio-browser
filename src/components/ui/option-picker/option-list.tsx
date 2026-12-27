import { ListboxPreview as Listbox } from '@base-ui/react/listbox'
import { Fragment } from 'react'

import type { Option } from './option'
import { OptionHeading } from './option-heading'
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
        {options.map((option, index) => (
          <Fragment key={option.value}>
            <OptionHeading options={options} index={index} />
            <Listbox.Item
              value={option.value}
              label={option.label}
              className={optionItemStyles}
            >
              <OptionRow option={option} isSelected={option.value === value} />
            </Listbox.Item>
          </Fragment>
        ))}
      </Listbox.List>
    </Listbox.Root>
  )
}
