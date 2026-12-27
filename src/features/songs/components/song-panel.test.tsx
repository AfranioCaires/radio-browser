import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { findCover } from '../api/find-cover'
import { identifySong } from '../api/identify-song'
import { useSongHistoryStore } from '../stores/song-history-store'
import { SongPanel } from './song-panel'

vi.mock('../api/identify-song', () => ({ identifySong: vi.fn() }))
vi.mock('../api/find-cover', () => ({ findCover: vi.fn() }))

const sina = { artist: 'Djavan', title: 'Sina' }

describe('SongPanel', () => {
  beforeEach(() => useSongHistoryStore.setState({ songs: [] }))

  it('shows the song, where to hear it, and remembers it', async () => {
    vi.mocked(identifySong).mockResolvedValue(sina)
    vi.mocked(findCover).mockResolvedValue({
      coverUrl: 'https://covers.test/luz.jpg',
      appleMusicUrl: 'https://music.test/sina',
    })
    render(<SongPanel station={createStation()} />, { wrapper: TestProviders })

    expect(await screen.findByRole('heading', { name: 'Sina' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Abrir no Apple Music' })).toHaveAttribute(
      'href',
      'https://music.test/sina',
    )
    expect(screen.getByRole('link', { name: 'Abrir no Spotify' })).toHaveAttribute(
      'href',
      'https://open.spotify.com/search/Djavan%20Sina',
    )
    expect(useSongHistoryStore.getState().songs).toMatchObject([
      { ...sina, coverUrl: 'https://covers.test/luz.jpg' },
    ])
  })

  it('still shows the song when the cover search fails', async () => {
    vi.mocked(identifySong).mockResolvedValue(sina)
    vi.mocked(findCover).mockRejectedValue(new Error('offline'))
    render(<SongPanel station={createStation()} />, { wrapper: TestProviders })

    expect(await screen.findByRole('heading', { name: 'Sina' })).toBeInTheDocument()
  })

  it('says when the station does not inform the song, and asks again', async () => {
    vi.mocked(identifySong).mockResolvedValueOnce(null).mockResolvedValue(sina)
    vi.mocked(findCover).mockResolvedValue(null)
    render(<SongPanel station={createStation()} />, { wrapper: TestProviders })

    expect(await screen.findByText(/não informou o nome da música/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(await screen.findByRole('heading', { name: 'Sina' })).toBeInTheDocument()
  })
})
