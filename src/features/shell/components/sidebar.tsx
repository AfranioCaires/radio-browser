import { Link } from '@tanstack/react-router'
import { Compass, Heart, Keyboard, Settings } from 'lucide-react'

import { SearchField } from '@/features/discover/components/search-field'
import { FavoriteShortcuts } from '@/features/favorites/components/favorite-shortcuts'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useNavigation } from '../hooks/use-navigation'
import { useSidebarPeek } from '../hooks/use-sidebar-peek'
import { useOverlayStore } from '../stores/overlay-store'
import { sidebarItemStyles } from './sidebar-styles'
import { SidebarToggle } from './sidebar-toggle'

export function Sidebar() {
  const { t } = useTranslation()
  const openSheet = useOverlayStore((state) => state.openSheet)
  const { isSidebarOpen } = useNavigation()
  const { isPeeking, edgeProps, areaProps, stopPeeking } = useSidebarPeek()
  const isVisible = isSidebarOpen || isPeeking

  return (
    <div {...areaProps} className='max-md:hidden'>
      {!isSidebarOpen && (
        <div
          {...edgeProps}
          className={cn(
            'fixed top-20 bottom-0 left-0 z-20 w-2.5',
            isPeeking && 'w-[258px]',
          )}
        />
      )}
      <aside
        inert={!isVisible}
        className={cn(
          'fixed inset-y-2.5 left-2.5 z-20 w-62 rounded-panel glass-surface transition-[translate] duration-300 ease-drawer motion-reduce:transition-none',
          isSidebarOpen ? 'glass-panel' : 'glass-menu',
          !isVisible && '-translate-x-[272px]',
          !isSidebarOpen && isPeeking && 'delay-100',
        )}
      >
        <div className='flex h-full scrollbar-none flex-col gap-0.5 overflow-y-auto overscroll-contain px-2.5 pt-14 pb-2.5'>
          <SearchField className='mb-2.5 rounded-[10px] [&_svg]:size-[18px] [&_svg]:stroke-[1.75]' />
          <nav aria-label={t('sections')} className='grid gap-0.5'>
            <Link to='/' className={sidebarItemStyles}>
              <Compass />
              {t('discover')}
            </Link>
            <Link to='/favorites' className={sidebarItemStyles}>
              <Heart />
              {t('favorites')}
            </Link>
          </nav>
          <FavoriteShortcuts />
          <div className='mt-auto grid gap-0.5 pt-4'>
            <button
              type='button'
              onClick={() => openSheet({ type: 'settings' })}
              className={sidebarItemStyles}
            >
              <Settings />
              {t('settings')}
            </button>
            <button
              type='button'
              onClick={() => openSheet({ type: 'shortcuts' })}
              className={sidebarItemStyles}
            >
              <Keyboard />
              {t('shortcuts')}
            </button>
          </div>
        </div>
      </aside>
      <SidebarToggle isOverSidebar={isVisible} onToggle={stopPeeking} />
    </div>
  )
}
