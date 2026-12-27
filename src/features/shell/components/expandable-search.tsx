import { Search } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { SearchField } from '@/features/discover/components/search-field'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useExpandableSearch } from '../hooks/use-expandable-search'
import { useNavigation } from '../hooks/use-navigation'

interface ExpandableSearchProps {
  buttonClassName: string
  fieldClassName: string
}

export function ExpandableSearch({
  buttonClassName,
  fieldClassName,
}: ExpandableSearchProps) {
  const { t } = useTranslation()
  const { focusSearch } = useNavigation()
  const { isOpen, onBlur, onKeyDown } = useExpandableSearch()

  if (!isOpen) {
    return (
      <IconButton
        label={t('searchStations')}
        onClick={focusSearch}
        className={buttonClassName}
      >
        <Search />
      </IconButton>
    )
  }

  return (
    <SearchField
      className={cn(
        'min-w-0 rounded-full bg-transparent focus-within:bg-transparent',
        fieldClassName,
      )}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    />
  )
}
