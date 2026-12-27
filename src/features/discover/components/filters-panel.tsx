import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useMoreFilters } from '../hooks/use-more-filters'
import { FilterRow } from './filter-row'

export function FiltersPanel() {
  const { t } = useTranslation()
  const { state, language, quality, activeCount, clear } = useMoreFilters()

  return (
    <div className='px-2 md:px-0'>
      <div className='overflow-clip rounded-[14px] bg-muted md:rounded-none md:bg-transparent'>
        {state.isAvailable && <FilterRow {...state} />}
        <FilterRow {...language} />
        <FilterRow {...quality} />
      </div>
      {state.isAvailable && (
        <p className='px-3.5 pt-2 text-[13px]/[18px] text-soft md:px-3 md:pb-1.5'>
          {t('stateHint')}
        </p>
      )}
      <Button
        variant='secondary'
        disabled={activeCount === 0}
        onClick={clear}
        className='mt-4 w-full md:mt-1 md:h-10'
      >
        {t('clearFilters')}
      </Button>
    </div>
  )
}
