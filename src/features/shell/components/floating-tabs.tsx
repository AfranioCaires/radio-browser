import { Link, useLocation } from '@tanstack/react-router'
import { Compass, Heart } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

const TAB_STYLES =
  'pressable flex h-full flex-1 items-center justify-center gap-2 rounded-[13px] whitespace-nowrap text-soft hover:text-foreground aria-[current=page]:bg-glass-hover aria-[current=page]:font-medium aria-[current=page]:text-foreground [&_svg]:size-5'

interface FloatingTabsProps {
  isCollapsed: boolean
  onExpand: () => void
  onNavigate: () => void
}

export function FloatingTabs({ isCollapsed, onExpand, onNavigate }: FloatingTabsProps) {
  const { t } = useTranslation()
  const isFavorites = useLocation({ select: ({ pathname }) => pathname === '/favorites' })
  const CurrentIcon = isFavorites ? Heart : Compass

  return (
    <nav
      aria-label={t('sections')}
      className={cn(
        'relative flex h-16 w-74 shrink-0 gap-0.5 overflow-hidden rounded-panel glass-surface p-[5px] transition-[width] duration-400 ease-drawer motion-reduce:transition-none',
        isCollapsed && 'w-16',
      )}
    >
      {isCollapsed ? (
        <IconButton
          label={t('sections')}
          aria-expanded={false}
          onClick={onExpand}
          className='size-full rounded-[13px] bg-glass-hover'
        >
          <CurrentIcon />
        </IconButton>
      ) : (
        <>
          <Link to='/' onClick={onNavigate} className={TAB_STYLES}>
            <Compass />
            {t('discover')}
          </Link>
          <Link to='/favorites' onClick={onNavigate} className={TAB_STYLES}>
            <Heart />
            {t('favorites')}
          </Link>
        </>
      )}
    </nav>
  )
}
