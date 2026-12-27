import type { ReactNode } from 'react'

import { Toaster } from '@/components/ui/toaster'
import { NowPlaying } from '@/features/player/components/now-playing'
import { StationBackdrop } from '@/features/stations/components/station-backdrop'
import { cn } from '@/lib/cn'

import { useAppShell } from '../hooks/use-app-shell'
import { ActivePlayer } from './active-player'
import { FloatingDock } from './floating-dock'
import { MobileTopBar } from './mobile-top-bar'
import { PageScroller } from './page-scroller'
import { SectionTitle } from './section-title'
import { SheetHost } from './sheet-host'
import { Sidebar } from './sidebar'
import { StatusBarGlass } from './status-bar-glass'
import { TabBar } from './tab-bar'

export function AppShell({ children }: { children: ReactNode }) {
  const { station, isFloating, isSidebarOpen, playerLayout } = useAppShell()
  const hasPanel = station !== null && playerLayout === 'panel'
  const isDocked = playerLayout === 'docked'
  const player = station && <ActivePlayer station={station} layout={playerLayout} />

  return (
    <div
      className={cn(
        'relative isolate min-h-dvh',
        !station && '[--dock:calc(60px+var(--safe-bottom))] md:[--dock:0px]',
        hasPanel && 'md:[--dock:0px]',
        isFloating && 'md:[--dock:74px]',
      )}
    >
      {station && (
        <StationBackdrop
          key={station.id}
          station={station}
          className='fixed -z-10 mask-[linear-gradient(#000,rgb(0_0_0/0.35)_420px)] md:absolute md:mask-[linear-gradient(#000,rgb(0_0_0/0.3)_420px)]'
        />
      )}
      {!isFloating && <Sidebar />}
      <PageScroller
        isBesidePanel={hasPanel}
        className={cn(
          'min-h-dvh overflow-x-clip px-4 pt-[calc(16px+var(--safe-top))] pb-[calc(var(--dock)+16px)] transition-[padding] duration-300 ease-drawer motion-reduce:transition-none md:h-dvh md:overscroll-contain md:mask-b-from-[calc(100%-32px)] md:mask-b-to-[calc(100%-10px)] md:px-10 md:pt-8',
          isSidebarOpen && 'md:pl-[290px]',
          !isFloating && !isSidebarOpen && 'md:pt-20',
          hasPanel && 'md:pr-[392px]',
        )}
      >
        <MobileTopBar />
        {!isFloating && !isSidebarOpen && <SectionTitle isBesidePanel={hasPanel} />}
        <div className='@container'>{children}</div>
      </PageScroller>
      {isFloating && (
        <FloatingDock isBesidePanel={hasPanel}>{isDocked && player}</FloatingDock>
      )}
      {!isDocked && player}
      <TabBar hasPlayer={station !== null} />
      <NowPlaying station={station} />
      <SheetHost />
      <StatusBarGlass />
      <Toaster />
    </div>
  )
}
