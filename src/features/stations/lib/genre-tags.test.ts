import { expect, it } from 'vitest'

import { getMainGenre } from './genre-tags'

it.each([
  [['entertainment', 'Sertaneja'], 'sertanejo'],
  [['Funk', 'fm'], 'funk'],
  [[], undefined],
])('finds the main genre of %j', (tags, genre) => {
  expect(getMainGenre(tags)).toBe(genre)
})
