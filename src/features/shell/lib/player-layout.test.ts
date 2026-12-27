import { describe, expect, it } from 'vitest'

import { getPlayerLayout } from './player-layout'

const WIDE = { isMobile: false, fitsPanel: true }
const NARROW = { isMobile: false, fitsPanel: false }
const PHONE = { isMobile: true, fitsPanel: false }

describe('getPlayerLayout', () => {
  it.each([
    ['sidebar', 'bottom', WIDE, 'bar'],
    ['sidebar', 'side', WIDE, 'panel'],
    ['floating', 'bottom', WIDE, 'docked'],
    ['floating', 'side', WIDE, 'panel'],
  ] as const)('%s navigation with the player at the %s', (...row) => {
    const [navigation, playerPlacement, screen, layout] = row
    expect(getPlayerLayout({ navigation, playerPlacement }, screen)).toBe(layout)
  })

  it('brings the player back down when the window is narrow', () => {
    const settings = { playerPlacement: 'side' } as const

    expect(getPlayerLayout({ ...settings, navigation: 'sidebar' }, NARROW)).toBe('bar')
    expect(getPlayerLayout({ ...settings, navigation: 'floating' }, NARROW)).toBe(
      'docked',
    )
  })

  it('ignores both settings on a phone', () => {
    const settings = { navigation: 'floating', playerPlacement: 'side' } as const
    expect(getPlayerLayout(settings, PHONE)).toBe('bar')
  })
})
