import { expect, it } from 'vitest'

import { isFullBleed } from './is-full-bleed'

it.each([
  [256, 256, true],
  [2488, 2483, true],
  [180, 180, false],
  [600, 300, false],
])('tells whether a %i by %i image can fill the cover', (width, height, expected) => {
  expect(isFullBleed(width, height)).toBe(expected)
})
