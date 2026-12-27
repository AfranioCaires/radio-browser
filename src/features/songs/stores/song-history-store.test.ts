import { beforeEach, expect, it } from 'vitest'

import { useSongHistoryStore } from './song-history-store'

const store = () => useSongHistoryStore.getState()

beforeEach(() => localStorage.clear())

it('dates the songs saved before the list had dates, only once', () => {
  localStorage.setItem(
    'radio-browser:songs',
    JSON.stringify([{ title: 'Sina', artist: 'Djavan' }]),
  )

  store().load()
  const [song] = store().songs
  expect(song?.foundAt).toBeGreaterThan(0)

  store().load()
  expect(store().songs).toEqual([song])
})

it('keeps each song once, newest first', () => {
  store().load()
  store().remember({ title: 'Sina', artist: 'Djavan', foundAt: 1 })
  store().remember({ title: 'Oceano', artist: 'Djavan', foundAt: 2 })
  store().remember({ title: 'Sina', artist: 'Djavan', foundAt: 3 })

  expect(store().songs.map(({ title, foundAt }) => [title, foundAt])).toEqual([
    ['Sina', 3],
    ['Oceano', 2],
  ])
})
