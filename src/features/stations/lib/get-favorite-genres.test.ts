import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { getFavoriteGenres } from './get-favorite-genres'

it('ranks the three genres that appear most and joins their spellings', () => {
  const stations = ['news', 'jazz', 'sertaneja', 'pop', 'sertanejo', 'pop'].map((tag) =>
    createStation({ tags: [tag] }),
  )

  expect(getFavoriteGenres(stations)).toEqual(['sertanejo', 'pop', 'news'])
})
