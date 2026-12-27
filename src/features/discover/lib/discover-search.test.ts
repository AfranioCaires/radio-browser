import { expect, it } from 'vitest'

import { createTranslate } from '@/features/i18n/lib/translate'

import { discoverSearchSchema } from './discover-search'
import { getDiscoverTitle } from './discover-title'

it('ignores filters that do not exist instead of breaking the page', () => {
  expect(
    discoverSearchSchema.parse({ q: 'jazz', country: 'brasil', genre: 'x', sort: 1 }),
  ).toEqual({ q: 'jazz' })
})

it.each([
  [{ country: 'BR' }, 'Mais ouvidas no Brasil'],
  [{ name: 'pan', country: 'BR' }, 'Resultados para “pan”'],
  [{ country: 'PT', genre: 'jazz' }, 'Mais ouvidas · Jazz · Portugal'],
  [{}, 'Mais ouvidas'],
])('names the list for %j', (query, title) => {
  expect(getDiscoverTitle(query, createTranslate('pt-BR'), 'pt-BR')).toBe(title)
})
