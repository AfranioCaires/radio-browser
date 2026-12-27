import { useLocation } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useExpandableSearch } from '../hooks/use-expandable-search'

export function SectionTitle({ isBesidePanel }: { isBesidePanel: boolean }) {
  const { t } = useTranslation()
  const isDiscover = useLocation({ select: ({ pathname }) => pathname === '/' })
  const { isOpen: isSearching } = useExpandableSearch()
  if (!isDiscover || isSearching) return null

  return (
    <p
      className={cn(
        'absolute inset-x-0 top-7 text-center font-semibold max-md:hidden',
        isBesidePanel && 'right-[358px]',
      )}
    >
      {t('discover')}
    </p>
  )
}
