import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'

import { useHistoryStore } from '@/features/history/stores/history-store'
import { getRecommendedStations } from '@/features/stations/api/get-recommended-stations'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { Recommendations } from './recommendations'

vi.mock('@/features/stations/api/get-recommended-stations')

const remember = (playedAt: number) =>
  useHistoryStore.setState({ entries: [{ station: createStation(), playedAt }] })

beforeEach(() => {
  vi.mocked(getRecommendedStations)
    .mockReset()
    .mockResolvedValue([createStation({ id: 'new', name: 'Rádio Nova' })])
})

it('suggests stations from what was played before', async () => {
  remember(Date.now() - 60_000)
  render(<Recommendations />, { wrapper: TestProviders })

  expect(await screen.findByRole('heading', { name: 'Rádio Nova' })).toBeVisible()
  expect(getRecommendedStations).toHaveBeenCalledWith(
    expect.objectContaining({ heard: [createStation()], country: 'BR' }),
    expect.anything(),
  )
})

it('stays out of the page for a station played in this visit', () => {
  remember(Date.now() + 60_000)
  const { container } = render(<Recommendations />, { wrapper: TestProviders })

  expect(container).toBeEmptyDOMElement()
  expect(getRecommendedStations).not.toHaveBeenCalled()
})

it('leaves no gap when nothing is found', async () => {
  vi.mocked(getRecommendedStations).mockResolvedValue([])
  remember(Date.now() - 60_000)
  const { container } = render(<Recommendations />, { wrapper: TestProviders })

  await waitFor(() => expect(container).toBeEmptyDOMElement())
})
