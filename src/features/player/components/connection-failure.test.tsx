import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { findSimilarStation } from '@/features/stations/api/find-similar-station'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { usePlayerStore } from '../stores/player-store'
import { ConnectionFailure } from './connection-failure'

vi.mock('@/features/stations/api/find-similar-station')

it('offers to retry or to play a similar station', async () => {
  const [toggle, play] = [vi.fn(), vi.fn()]
  const similar = createStation({ id: 'similar' })
  vi.mocked(findSimilarStation).mockResolvedValue(similar)
  usePlayerStore.setState({ station: createStation(), toggle, play })
  render(<ConnectionFailure />, { wrapper: TestProviders })

  await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))
  expect(toggle).toHaveBeenCalledOnce()

  await userEvent.click(screen.getByRole('button', { name: 'Ouvir parecida' }))
  expect(play).toHaveBeenCalledWith(similar)
})
