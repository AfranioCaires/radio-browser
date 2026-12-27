import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

const RINGS = [
  '-inset-[62px] [animation-delay:0.4s]',
  '-inset-[38px] [animation-delay:0.2s]',
  '-inset-[17px]',
]

export function SongSearching({ station }: { station: Station }) {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center pt-[68px] pb-6 text-center'>
      <div className='relative mb-[76px]'>
        {RINGS.map((ring) => (
          <span
            key={ring}
            className={cn('absolute animate-breathe rounded-full bg-glass', ring)}
          />
        ))}
        <StationArtwork station={station} className='size-26 rounded-full text-3xl' />
      </div>
      <p className='text-xl/7 font-semibold tracking-[-0.02em]'>{t('songListening')}</p>
    </div>
  )
}
