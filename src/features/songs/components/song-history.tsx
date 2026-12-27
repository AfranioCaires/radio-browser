import { useTranslation } from '@/features/i18n/hooks/use-translation'

import type { Song } from '../lib/song'

export function SongHistory({ songs }: { songs: Song[] }) {
  const { t } = useTranslation()

  return (
    <section className='mt-5 border-t border-border pt-3'>
      <h3 className='text-[13px]/[18px] text-muted-foreground'>{t('foundBefore')}</h3>
      <ul>
        {songs.map(({ title, artist }) => (
          <li key={`${artist} ${title}`} className='truncate py-1.5'>
            {title} · {artist}
          </li>
        ))}
      </ul>
    </section>
  )
}
