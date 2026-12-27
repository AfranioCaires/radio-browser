import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useDiscoverFilters } from '../hooks/use-discover-filters'
import { useMoreFilters } from '../hooks/use-more-filters'
import { FilterChip } from './filter-chip'
import { FiltersButton } from './filters-button'

export function DiscoverFilters() {
  const { t } = useTranslation()
  const { country, genre, sort } = useDiscoverFilters()
  const { activeCount } = useMoreFilters()

  return (
    <div className='flex shrink-0 scrollbar-none gap-2 max-md:-mx-4 max-md:-my-1 max-md:overflow-x-auto max-md:px-4 max-md:py-2'>
      <FiltersButton activeCount={activeCount} />
      <FilterChip
        {...country}
        search={{ label: t('searchCountry'), emptyMessage: t('noCountryFound') }}
      />
      <FilterChip
        {...genre}
        placeholder={t('genre')}
        search={{ label: t('searchGenre'), emptyMessage: t('noGenreFound') }}
      />
      <FilterChip {...sort} />
    </div>
  )
}
