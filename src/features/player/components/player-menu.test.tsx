import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'

import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { identifySong } from '@/features/songs/api/identify-song'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { useSleepTimerStore } from '../stores/sleep-timer-store'
import { PlayerMenu } from './player-menu'

vi.mock('@/features/songs/api/identify-song', () => ({ identifySong: vi.fn() }))

const openMenu = async () => {
  render(<PlayerMenu station={createStation()} />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('button', { name: 'Mais' }))
}

beforeEach(() => {
  useOverlayStore.setState({ sheet: null, isSheetOpen: false })
  act(() => useSleepTimerStore.getState().setMinutes(0))
})

it('shares the station', async () => {
  vi.mocked(identifySong).mockResolvedValue({ artist: 'Djavan', title: 'Sina' })
  await openMenu()
  await userEvent.click(
    await screen.findByRole('menuitem', { name: 'Compartilhar rádio' }),
  )

  expect(useOverlayStore.getState()).toMatchObject({
    isSheetOpen: true,
    sheet: { type: 'share' },
  })
})

it('says why the song is unavailable and does not open it', async () => {
  vi.mocked(identifySong).mockResolvedValue(null)
  await openMenu()
  await userEvent.click(await screen.findByText(/não informou o nome da música/))

  expect(useOverlayStore.getState().isSheetOpen).toBe(false)
})

it('sets the sleep timer and shows the time left', async () => {
  vi.mocked(identifySong).mockResolvedValue(null)
  await openMenu()
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Desligar sozinho' }))
  await userEvent.click(
    await screen.findByRole('menuitemradio', { name: 'Em 30 minutos' }),
  )

  expect(screen.getByText('30 min')).toBeInTheDocument()
})
