import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import type { Station } from '@/features/stations/lib/station'

const RIPPLE =
  'absolute inset-0 animate-ripple rounded-[18px] border-2 border-soft opacity-0'

export function SongSearching({ station }: { station: Station }) {
  const { t } = useTranslation()

  return (
    <div className='grid justify-items-center gap-1.5 text-center'>
      <div className='relative mt-5 mb-8.5'>
        <span className={RIPPLE} />
        <span className={`${RIPPLE} [animation-delay:0.8s]`} />
        <span className={`${RIPPLE} [animation-delay:1.6s]`} />
        <StationArtwork
          station={station}
          framed
          className='size-26 rounded-[18px] text-3xl'
        />
      </div>
      <p className='font-medium'>{t('songListening')}</p>
      <p className='text-[13px]/[18px] text-muted-foreground'>{t('songListeningHint')}</p>
    </div>
  )
}
