import { expect, it } from 'vitest'

import { getDefaultCountry } from './default-country'

it.each([
  ['starts at home', 'BR', undefined, 'BR'],
  ['searches by name everywhere', 'BR', 'bbc', 'all'],
  ['starts everywhere without a home country', '', undefined, 'all'],
])('%s', (_case, homeCountry, name, expected) => {
  expect(getDefaultCountry(homeCountry, name)).toBe(expected)
})
