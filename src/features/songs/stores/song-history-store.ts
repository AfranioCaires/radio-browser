import { z } from 'zod'
import { create } from 'zustand'

import { readStorage, writeStorage } from '@/lib/storage'

import { songSchema, type Song } from '../lib/song'

const STORAGE_KEY = 'radio-browser:songs'
const MAX_SONGS = 20

interface SongHistoryState {
  songs: Song[]
  remember: (song: Song) => void
}

export const useSongHistoryStore = create<SongHistoryState>()((set, get) => ({
  songs: readStorage(STORAGE_KEY, (value) => z.array(songSchema).parse(value), []),
  remember: (song) => {
    const others = get().songs.filter(
      ({ title, artist }) => title !== song.title || artist !== song.artist,
    )
    const songs = [song, ...others].slice(0, MAX_SONGS)
    writeStorage(STORAGE_KEY, songs)
    set({ songs })
  },
}))
