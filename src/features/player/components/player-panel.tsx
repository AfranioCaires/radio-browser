import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { NowPlayingContent } from './now-playing-content'

export function PlayerPanel({ station }: { station: Station }) {
  const { t } = useTranslation()

  return (
    <section
      aria-label={t('player')}
      className='fixed inset-y-2.5 right-2.5 z-10 flex w-87 overflow-hidden rounded-panel glass-surface transition-[translate] duration-300 ease-drawer glass-panel starting:translate-x-full'
    >
      <div className='flex w-full scrollbar-none overflow-y-auto overscroll-contain pt-8'>
        <NowPlayingContent station={station} />
      </div>
    </section>
  )
}
