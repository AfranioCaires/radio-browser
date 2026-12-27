import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { identifySong } from '../api/identify-song'
import { useSongHistoryStore } from '../stores/song-history-store'
import { SongPanel } from './song-panel'

vi.mock('../api/identify-song', () => ({ identifySong: vi.fn() }))

const sina = { artist: 'Djavan', title: 'Sina' }

describe('SongPanel', () => {
  beforeEach(() => useSongHistoryStore.setState({ songs: [] }))

  it('shows the song, where to hear it, and remembers it', async () => {
    vi.mocked(identifySong).mockResolvedValue(sina)
    render(<SongPanel station={createStation()} />, { wrapper: TestProviders })

    expect(await screen.findByRole('heading', { name: 'Sina' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Spotify' })).toHaveAttribute(
      'href',
      'https://open.spotify.com/search/Djavan%20Sina',
    )
    expect(useSongHistoryStore.getState().songs).toEqual([sina])
  })

  it('says when the station does not inform the song', async () => {
    vi.mocked(identifySong).mockResolvedValue(null)
    render(<SongPanel station={createStation()} />, { wrapper: TestProviders })

    expect(await screen.findByText(/não informou o nome da música/)).toBeInTheDocument()
  })
})
