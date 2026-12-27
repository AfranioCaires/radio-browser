import { PanelLeft } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useExpandableSearch } from '../hooks/use-expandable-search'
import { useNavigation } from '../hooks/use-navigation'
import { ExpandableSearch } from './expandable-search'

interface SidebarToggleProps {
  isOverSidebar: boolean
  onToggle: () => void
}

export function SidebarToggle({ isOverSidebar, onToggle }: SidebarToggleProps) {
  const { t } = useTranslation()
  const { isSidebarOpen, toggleSidebar } = useNavigation()
  const { isOpen: isSearchOpen } = useExpandableSearch()

  return (
    <div
      className={cn(
        'fixed top-[18px] left-[18px] z-30 flex h-11 w-11 gap-0.5 overflow-hidden rounded-full p-1 transition-[width] duration-300 ease-drawer motion-reduce:transition-none',
        !isOverSidebar && 'w-[82px] glass-surface glass-panel',
        !isOverSidebar && isSearchOpen && 'w-80',
      )}
    >
      <IconButton
        label={isSidebarOpen ? t('hideSidebar') : t('showSidebar')}
        aria-expanded={isSidebarOpen}
        onClick={() => {
          onToggle()
          toggleSidebar()
        }}
        className='size-9 [&_svg]:size-[18px]'
      >
        <PanelLeft strokeWidth={1.75} />
      </IconButton>
      {!isOverSidebar && (
        <ExpandableSearch
          buttonClassName='size-9 [&_svg]:size-[18px]'
          fieldClassName='h-9 flex-1 pr-4 pl-2 [&_svg]:size-[18px]'
        />
      )}
    </div>
  )
}
