import { act, renderHook, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { searchStations } from '@/features/stations/api/search-stations'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { useStationSearch } from './use-station-search'

vi.mock('@/features/stations/api/search-stations')

const createPage = (from: number, size: number) =>
  Array.from({ length: size }, (_, index) =>
    createStation({ id: `${from + index}`, name: `${from + index}` }),
  )

it('loads page after page, without repeating stations, until the end', async () => {
  vi.mocked(searchStations)
    .mockResolvedValueOnce(createPage(0, 30))
    .mockResolvedValueOnce(createPage(28, 12))
  const { result } = renderHook(() => useStationSearch({ country: 'BR' }), {
    wrapper: TestProviders,
  })
  await waitFor(() => expect(result.current.stations).toHaveLength(30))

  await act(async () => {
    await result.current.fetchNextPage()
  })
  await waitFor(() => expect(result.current.stations).toHaveLength(40))
  expect(result.current.hasNextPage).toBe(false)
  expect(searchStations).toHaveBeenLastCalledWith(
    { country: 'BR' },
    { offset: 30, limit: 30 },
    expect.any(AbortSignal),
  )
})
