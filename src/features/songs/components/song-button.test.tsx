import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'

import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { identifySong } from '../api/identify-song'
import { SongButton } from './song-button'

vi.mock('../api/identify-song', () => ({ identifySong: vi.fn() }))

beforeEach(() => useOverlayStore.setState({ sheet: null, isSheetOpen: false }))

it('explains itself instead of opening a window when there is no song', async () => {
  vi.mocked(identifySong).mockResolvedValue(null)
  render(<SongButton station={createStation()} />, { wrapper: TestProviders })
  const button = screen.getByRole('button', { name: 'Que música é essa?' })
  await waitFor(() => expect(button).toHaveAttribute('aria-disabled', 'true'))

  await userEvent.hover(button)
  expect(await screen.findByText(/não informou o nome da música/)).toBeInTheDocument()

  await userEvent.click(button)
  expect(useOverlayStore.getState().isSheetOpen).toBe(false)
})

it('opens the song when the station informs it', async () => {
  vi.mocked(identifySong).mockResolvedValue({ artist: 'Djavan', title: 'Sina' })
  render(<SongButton station={createStation()} />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('button', { name: 'Que música é essa?' }))

  expect(useOverlayStore.getState()).toMatchObject({ isSheetOpen: true })
})
