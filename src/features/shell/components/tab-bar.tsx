import { Link } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { SECTIONS } from '../lib/sections'

const TAB_STYLES =
  'pressable grid flex-1 place-content-center place-items-center gap-0.5 text-xs/4 text-soft aria-[current=page]:font-medium aria-[current=page]:text-foreground [&_svg]:size-5'

export function TabBar({ hasPlayer }: { hasPlayer: boolean }) {
  const { t } = useTranslation()

  return (
    <nav
      aria-label={t('sections')}
      className={cn(
        'fixed inset-x-0 bottom-0 z-20 flex h-[calc(60px+var(--safe-bottom))] pb-(--safe-bottom) md:hidden',
        !hasPlayer && 'glass-surface glass-flush',
      )}
    >
      {SECTIONS.map(({ to, label, Icon }) => (
        <Link key={to} to={to} className={TAB_STYLES}>
          <Icon />
          {t(label)}
        </Link>
      ))}
    </nav>
  )
}
