import { Button } from '@/components/ui/button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { PageHeading } from '@/features/shell/components/page-heading'

import { useHistory } from '../hooks/use-history'
import { HistoryDaySection } from './history-day-section'
import { HistoryEmpty } from './history-empty'

export function HistoryView() {
  const { t } = useTranslation()
  const { days, stations, isEmpty, clear } = useHistory()

  return (
    <>
      <PageHeading
        title={t('recentlyPlayed')}
        action={
          stations.length > 0 && (
            <Button
              variant='secondary'
              size='sm'
              onClick={clear}
              className='rounded-full shadow-rim'
            >
              {t('clearHistory')}
            </Button>
          )
        }
      />
      {isEmpty && <HistoryEmpty />}
      {days.map((day) => (
        <HistoryDaySection key={day.label} day={day} queue={stations} />
      ))}
    </>
  )
}
