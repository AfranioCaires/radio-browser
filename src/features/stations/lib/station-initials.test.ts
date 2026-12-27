import { expect, it } from 'vitest'

import { getStationInitials } from './station-initials'

it.each([
  ['Rádio Jovem Pan FM', 'JP'],
  ['Rádio FM', 'RF'],
  ['東京 FM', '東'],
  ['!!!', 'F'],
])('takes the initials of %s', (name, initials) => {
  expect(getStationInitials(name)).toBe(initials)
})
