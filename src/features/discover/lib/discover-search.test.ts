import { expect, it } from 'vitest'

import { createTranslate } from '@/features/i18n/lib/translate'
import type { StationQuery } from '@/features/stations/api/search-stations'

import { discoverSearchSchema } from './discover-search'
import { getDiscoverTitle } from './discover-title'

it('ignores filters that do not exist instead of breaking the page', () => {
  expect(
    discoverSearchSchema.parse({ q: 'jazz', country: 'brasil', genre: 'x', sort: 1 }),
  ).toEqual({ q: 'jazz' })
})

it.each<[StationQuery, string]>([
  [{ country: 'BR' }, 'Mais ouvidas no Brasil'],
  [{ name: 'pan', country: 'BR' }, 'Resultados para “pan”'],
  [{ country: 'PT', genre: 'jazz' }, 'Jazz · Portugal'],
  [
    { country: 'BR', state: 'Minas Gerais', genre: 'samba' },
    'Samba e pagode · Minas Gerais',
  ],
  [{ language: 'ja', sort: 'votes' }, 'Mais votadas · Japonês'],
  [{ country: 'BR', sort: 'trending' }, 'Em alta no Brasil'],
  [{}, 'Mais ouvidas'],
])('names the list for %j', (query, title) => {
  expect(getDiscoverTitle(query, createTranslate('pt-BR'), 'pt-BR')).toBe(title)
})

it('names the list of stations nearby', () => {
  const t = createTranslate('pt-BR')

  expect(getDiscoverTitle({ country: '' }, t, 'pt-BR', true)).toBe('Perto de você')
  expect(getDiscoverTitle({ genre: 'jazz' }, t, 'pt-BR', true)).toBe(
    'Jazz · Perto de você',
  )
})
