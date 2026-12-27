import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { findCover } from '../api/find-cover'
import { useSongHistoryStore } from '../stores/song-history-store'
import { useMissingCovers } from './use-missing-covers'

vi.mock('../api/find-cover', () => ({ findCover: vi.fn() }))

const cover = {
  coverUrl: 'https://covers.test/a.jpg',
  appleMusicUrl: 'https://music.test',
}
const getCovers = () => useSongHistoryStore.getState().songs.map((song) => song.coverUrl)

beforeEach(() => {
  vi.mocked(findCover).mockReset()
  useSongHistoryStore.setState({
    songs: ['Sina', 'Oceano'].map((title) => ({ title, artist: 'Djavan', foundAt: 1 })),
  })
})

it('looks for each missing cover once, even when there is none', async () => {
  vi.mocked(findCover).mockResolvedValueOnce(null).mockResolvedValueOnce(cover)
  renderHook(useMissingCovers, { wrapper: TestProviders })

  await waitFor(() => expect(getCovers()).toEqual(['', cover.coverUrl]))
  expect(findCover).toHaveBeenCalledTimes(2)
})

it('stops when the search fails, and leaves the song for later', async () => {
  vi.mocked(findCover).mockRejectedValue(new Error('403'))
  renderHook(useMissingCovers, { wrapper: TestProviders })

  await waitFor(() => expect(findCover).toHaveBeenCalled())
  await Promise.resolve()
  expect(findCover).toHaveBeenCalledTimes(1)
  expect(getCovers()).toEqual([undefined, undefined])
})
