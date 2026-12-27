import { ArrowUpRight } from 'lucide-react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'

import type { SavedSong } from '../lib/song'
import { getSongLinks } from '../lib/song-links'

export function SongLinks({ song }: { song: SavedSong }) {
  const { t } = useTranslation()

  return (
    <ul className='mt-5 w-full overflow-hidden rounded-[14px] bg-muted text-left'>
      {getSongLinks(song).map(({ label, iconUrl, url }) => (
        <li key={label} className='group/link'>
          <a
            href={url}
            target='_blank'
            rel='noreferrer'
            className='relative flex h-12 items-center gap-3 px-3.5 -outline-offset-2 after:absolute after:right-0 after:bottom-0 after:left-12 after:h-px after:bg-border group-last/link:after:hidden hover:bg-muted-hover active:bg-muted-hover'
          >
            <img src={iconUrl} alt='' className='size-[22px]' />
            <span className='flex-1'>{t('openIn', { name: label })}</span>
            <ArrowUpRight className='size-[18px] text-muted-foreground' />
          </a>
        </li>
      ))}
    </ul>
  )
}
