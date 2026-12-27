import { expect, it } from 'vitest'

import { getThemeColor } from './theme-color'

it('uses the page background without a station', () => {
  expect(getThemeColor('dark', null)).toBe('#0a0a0a')
  expect(getThemeColor('light', null)).toBe('#ffffff')
})

it('shades the station colour like the page does', () => {
  expect(getThemeColor('dark', [200, 100, 0])).toBe('#4c2600')
  expect(getThemeColor('light', [200, 100, 0])).toBe('#eed0b1')
})

it('fades to the page background', () => {
  expect(getThemeColor('dark', [200, 100, 0], 0)).toBe('#0a0a0a')
})
