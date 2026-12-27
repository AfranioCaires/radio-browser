import { Link, useLocation } from '@tanstack/react-router'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { SECTIONS } from '../lib/sections'

const TAB_STYLES =
  'pressable flex h-full flex-1 items-center justify-center gap-2 rounded-[13px] whitespace-nowrap text-soft hover:text-foreground aria-[current=page]:bg-glass-hover aria-[current=page]:font-medium aria-[current=page]:text-foreground [&_svg]:size-5'

interface FloatingTabsProps {
  isCollapsed: boolean
  onExpand: () => void
  onNavigate: () => void
}

export function FloatingTabs({ isCollapsed, onExpand, onNavigate }: FloatingTabsProps) {
  const { t } = useTranslation()
  const path = useLocation({ select: ({ pathname }) => pathname })
  const { Icon: CurrentIcon } = SECTIONS.find(({ to }) => to === path) ?? SECTIONS[0]

  return (
    <nav
      aria-label={t('sections')}
      className={cn(
        'relative flex h-16 w-96 shrink-0 gap-0.5 overflow-hidden rounded-panel glass-surface p-[5px] transition-[width] duration-400 ease-drawer motion-reduce:transition-none',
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
        SECTIONS.map(({ to, label, Icon }) => (
          <Link key={to} to={to} onClick={onNavigate} className={TAB_STYLES}>
            <Icon />
            {t(label)}
          </Link>
        ))
      )}
    </nav>
  )
}
