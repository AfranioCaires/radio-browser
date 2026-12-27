import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useSearchField } from '../hooks/use-search-field'
import { ClearSearchButton } from './clear-search-button'

interface SearchFieldProps extends Pick<ComponentProps<'input'>, 'onBlur' | 'onKeyDown'> {
  className?: string
}

export function SearchField({ className, ...inputProps }: SearchFieldProps) {
  const { t } = useTranslation()
  const { text, search, clear, inputRef } = useSearchField()

  return (
    <label
      className={cn(
        'flex h-10 shrink-0 items-center gap-2 rounded-full bg-glass px-3 text-muted-foreground transition-colors focus-within:bg-glass-hover',
        className,
      )}
    >
      <Search className='size-5 shrink-0' />
      <input
        {...inputProps}
        ref={inputRef}
        type='search'
        enterKeyHint='search'
        autoComplete='off'
        data-search-field
        aria-label={t('searchStations')}
        placeholder={t('searchStations')}
        value={text}
        onChange={(event) => search(event.target.value)}
        className='min-w-0 flex-1 appearance-none bg-transparent text-foreground outline-none placeholder:text-muted-foreground'
      />
      {text && <ClearSearchButton onClear={clear} />}
    </label>
  )
}
