import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'

import { usePlayerStore } from '@/features/player/stores/player-store'
import { getRandomStations } from '@/features/stations/api/get-random-stations'
import { parseStation } from '@/features/stations/lib/parse-station'
import { TestProviders } from '@/test/test-providers'

import { useSurprise } from './use-surprise'

vi.mock('@/features/stations/api/get-random-stations')
vi.mock('@tanstack/react-router', () => ({ useSearch: () => ({ genre: 'jazz' }) }))

const createStation = (stationuuid: string) => parseStation({ stationuuid })
const play = vi.fn()

beforeEach(() => {
  vi.mocked(getRandomStations).mockReset()
  play.mockReset()
  usePlayerStore.setState({ play })
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
})

it('plays a station of the chosen genre and draws the next ones ahead', async () => {
  const first = [createStation('a'), createStation('b')]
  const second = [createStation('c')]
  vi.mocked(getRandomStations).mockResolvedValueOnce(first).mockResolvedValue(second)
  const { result } = renderHook(useSurprise, { wrapper: TestProviders })

  act(() => result.current.surprise())
  await waitFor(() => expect(play).toHaveBeenLastCalledWith(first[0], first))
  expect(getRandomStations).toHaveBeenCalledTimes(2)
  expect(getRandomStations).toHaveBeenCalledWith('jazz')

  act(() => result.current.surprise())
  await waitFor(() => expect(play).toHaveBeenLastCalledWith(second[0], second))
})
