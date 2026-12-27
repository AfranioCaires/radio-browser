import { expect, it } from 'vitest'

import { hslToRgb } from './station-tint'

it.each([
  ['hsl(0 100% 50%)', [255, 0, 0]],
  ['hsl(120 100% 25%)', [0, 128, 0]],
  ['hsl(240 0% 100%)', [255, 255, 255]],
])('converts %s', (color, expected) => {
  expect(hslToRgb(color).map(Math.round)).toEqual(expected)
})
