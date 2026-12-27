import { FavoriteButton } from '@/features/favorites/components/favorite-button'
import { ShareButton } from '@/features/sharing/components/share-button'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { usePlayerStatus } from '../hooks/use-player-status'

export function NowPlayingTitle({ station }: { station: Station }) {
  const { name, details } = useStationLabels(station)
  const { label, isSettled } = usePlayerStatus()

  return (
    <div className='mt-6 mb-5 flex items-center phone:mt-7 phone:mb-6.5'>
      <div className='min-w-0 flex-1'>
        <h2
          dir='auto'
          className='line-clamp-2 text-[22px]/7 font-semibold tracking-[-0.02em] wrap-anywhere'
        >
          {name}
        </h2>
        <p role='status' className='truncate text-soft'>
          {isSettled ? details : label}
        </p>
      </div>
      <FavoriteButton station={station} />
      <ShareButton station={station} className='-mr-3' />
    </div>
  )
}
