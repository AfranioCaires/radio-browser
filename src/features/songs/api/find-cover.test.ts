import { afterEach, expect, it, vi } from 'vitest'

import { findCover } from './find-cover'

const sina = { title: 'Sina', artist: 'Djavan' }

function answerWith(...tracks: [string, string][]) {
  const results = tracks.map(([trackName, artistName]) => ({
    trackName,
    artistName,
    artworkUrl100: 'https://covers.test/luz/100x100bb.jpg',
    trackViewUrl: `https://music.test/${artistName}`,
  }))
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(async () => Response.json({ results })),
  )
}

afterEach(() => vi.unstubAllGlobals())

it('finds a large cover of the same song by the same artist', async () => {
  answerWith(['Sina', 'Cover Band'], ['Sina (Ao Vivo)', 'Djavan'])

  expect(await findCover(sina, 'BR')).toEqual({
    coverUrl: 'https://covers.test/luz/400x400bb.jpg',
    appleMusicUrl: 'https://music.test/Djavan',
  })
})

it('prefers no cover to a wrong one', async () => {
  answerWith(['Oceano', 'Djavan'])

  expect(await findCover(sina, 'BR')).toBeNull()
})

it('tries the largest store when the local one does not have the song', async () => {
  answerWith()
  await findCover(sina, 'BR')

  const countries = vi
    .mocked(fetch)
    .mock.calls.map(([url]) => new URL(String(url)).searchParams.get('country'))
  expect(countries).toEqual(['BR', 'US'])
})
