import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { usePlayerStatus } from '../hooks/use-player-status'

export function PlayerSummary({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { name, genre, place } = useStationLabels(station)
  const { label, isSettled } = usePlayerStatus()
  const setNowPlayingOpen = useOverlayStore((state) => state.setNowPlayingOpen)
  const context = genre || place

  return (
    <button
      type='button'
      aria-label={t('openNowPlaying')}
      onClick={() => setNowPlayingOpen(true)}
      className='mr-2 flex min-w-0 pressable items-center gap-3 rounded-lg text-left max-md:flex-1 md:gap-3.5'
    >
      <StationArtwork station={station} className='size-12 rounded-[10px] text-sm' />
      <span className='min-w-0'>
        <span dir='auto' className='block truncate font-medium'>
          {name}
        </span>
        <span role='status' className='block truncate text-[13px]/[18px] text-soft'>
          {isSettled && context ? `${label} · ${context}` : label}
        </span>
      </span>
    </button>
  )
}
