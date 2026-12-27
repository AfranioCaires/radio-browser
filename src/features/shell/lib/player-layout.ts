import type { Settings } from '@/features/settings/lib/settings'

export type PlayerLayout = 'bar' | 'docked' | 'panel'

interface Screen {
  isMobile: boolean
  fitsPanel: boolean
}

export function getPlayerLayout(
  { navigation, playerPlacement }: Pick<Settings, 'navigation' | 'playerPlacement'>,
  { isMobile, fitsPanel }: Screen,
): PlayerLayout {
  if (isMobile) return 'bar'
  if (playerPlacement === 'side' && fitsPanel) return 'panel'

  return navigation === 'floating' ? 'docked' : 'bar'
}
