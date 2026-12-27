import { Clock, Music } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { PageHeading } from '@/features/shell/components/page-heading'
import { SongDaySection } from '@/features/songs/components/song-day-section'
import { useSongDays } from '@/features/songs/hooks/use-song-days'

import { useHistory } from '../hooks/use-history'
import { useHistoryList } from '../hooks/use-history-list'
import { HISTORY_LISTS } from '../lib/history-search'
import { HistoryDaySection } from './history-day-section'
import { HistoryEmpty } from './history-empty'

export function HistoryView() {
  const { t } = useTranslation()
  const { list, showList } = useHistoryList()
  const stations = useHistory()
  const songs = useSongDays()
  const isSongs = list === 'songs'
  const { days, clear } = isSongs ? songs : stations

  return (
    <>
      <PageHeading
        title={t('recent')}
        action={
          days.length > 0 && (
            <Button
              variant='secondary'
              size='sm'
              onClick={clear}
              className='rounded-full glass-button'
            >
              {t('clearHistory')}
            </Button>
          )
        }
      />
      <div className='mb-5 md:max-w-80'>
        <SegmentedControl
          label={t('recent')}
          options={HISTORY_LISTS.map((value) => ({ value, label: t(value) }))}
          value={list}
          onChange={showList}
        />
      </div>
      {!isSongs && stations.isEmpty && (
        <HistoryEmpty
          Icon={Clock}
          title={t('historyEmptyTitle')}
          text={t('historyEmptyBody')}
        />
      )}
      {isSongs && songs.isEmpty && (
        <HistoryEmpty
          Icon={Music}
          title={t('songsEmptyTitle')}
          text={t('songsEmptyBody')}
        />
      )}
      {!isSongs &&
        stations.days.map((day) => (
          <HistoryDaySection key={day.label} day={day} queue={stations.stations} />
        ))}
      {isSongs && songs.days.map((day) => <SongDaySection key={day.label} day={day} />)}
    </>
  )
}
