import { Combobox } from '@base-ui/react/combobox'
import { Search } from 'lucide-react'
import { Fragment } from 'react'

import type { Option } from './option'
import { OptionHeading } from './option-heading'
import { OptionRow } from './option-row'
import { optionItemStyles, optionListStyles } from './option-styles'
import { useOptionSearch } from './use-option-search'

interface SearchableOptionListProps {
  label: string
  emptyMessage: string
  options: Option[]
  value: string
  onChoose: (value: string) => void
}

export function SearchableOptionList({
  label,
  emptyMessage,
  options,
  value,
  onChoose,
}: SearchableOptionListProps) {
  const { query, setQuery, matches } = useOptionSearch(options)

  return (
    <Combobox.Root
      inline
      open
      autoHighlight
      items={matches}
      filter={null}
      value={options.find((option) => option.value === value) ?? null}
      isItemEqualToValue={(item, selected) => item.value === selected.value}
      onValueChange={(option) => onChoose(option?.value ?? value)}
      inputValue={query}
      onInputValueChange={(text, { reason }) => {
        if (reason === 'input-change') setQuery(text)
      }}
    >
      <label className='mb-1.5 flex h-11 items-center gap-2.5 rounded-full bg-glass px-2.5 text-soft md:h-10 md:rounded-xl'>
        <Search className='size-4 shrink-0' />
        <Combobox.Input
          aria-label={label}
          placeholder={label}
          className='min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-soft'
        />
      </label>
      <Combobox.Empty className='px-2.5 text-[13px] text-soft not-empty:py-3'>
        {emptyMessage}
      </Combobox.Empty>
      <Combobox.List className={optionListStyles}>
        {(option: Option, index: number) => (
          <Fragment key={option.value}>
            <OptionHeading options={matches} index={index} />
            <Combobox.Item value={option} className={optionItemStyles}>
              <OptionRow option={option} isSelected={option.value === value} />
            </Combobox.Item>
          </Fragment>
        )}
      </Combobox.List>
    </Combobox.Root>
  )
}
