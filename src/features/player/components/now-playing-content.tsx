import { SongButton } from '@/features/songs/components/song-button'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { usePlayerStatus } from '../hooks/use-player-status'
import { ConnectionFailure } from './connection-failure'
import { NowPlayingTitle } from './now-playing-title'
import { PlayerControls } from './player-controls'
import { QualityPicker } from './quality-picker'
import { SleepTimerPicker } from './sleep-timer-picker'
import { VolumeControl } from './volume-control'

export function NowPlayingContent({ station }: { station: Station }) {
  const { hasFailed } = usePlayerStatus()

  return (
    <div className='m-auto w-full max-w-[428px] px-6 pb-[calc(32px+var(--safe-bottom))]'>
      <StationArtwork
        key={station.id}
        station={station}
        framed
        className={cn(
          'mx-auto w-[min(100%,calc(100dvh-440px-var(--safe-top)))] rounded-[20px] text-[88px] shadow-floating transition-opacity duration-200',
          hasFailed && 'opacity-45',
        )}
      />
      <NowPlayingTitle station={station} />
      <PlayerControls large />
      <div className='mt-6'>
        {hasFailed ? (
          <ConnectionFailure />
        ) : (
          <>
            <VolumeControl large />
            <div className='mt-3 flex items-center justify-between'>
              <SongButton station={station} className='-ml-3' />
              <span className='-mr-2.5 flex items-center'>
                <QualityPicker station={station} />
                <SleepTimerPicker />
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
