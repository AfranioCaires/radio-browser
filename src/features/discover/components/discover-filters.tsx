import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useDiscoverFilters } from '../hooks/use-discover-filters'
import { FilterChip } from './filter-chip'

export function DiscoverFilters() {
  const { t } = useTranslation()
  const { country, genre, sort } = useDiscoverFilters()

  return (
    <div className='flex shrink-0 scrollbar-none gap-2 max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:py-1'>
      <FilterChip
        {...country}
        search={{ label: t('searchCountry'), emptyMessage: t('noCountryFound') }}
      />
      <FilterChip {...genre} placeholder={t('genre')} />
      <FilterChip {...sort} />
    </div>
  )
}
