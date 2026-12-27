import type { Station } from '@/features/stations/lib/station'

import type { HistoryDay } from '../lib/group-by-day'
import { HistoryRow } from './history-row'

interface HistoryDaySectionProps {
  day: HistoryDay
  queue: Station[]
}

export function HistoryDaySection({ day, queue }: HistoryDaySectionProps) {
  return (
    <section className='mb-5 md:mb-7'>
      <h2 className='mb-1 text-[13px]/[18px] font-medium text-muted-foreground'>
        {day.label}
      </h2>
      <ul>
        {day.entries.map((entry) => (
          <HistoryRow key={entry.station.id} entry={entry} queue={queue} />
        ))}
      </ul>
    </section>
  )
}
