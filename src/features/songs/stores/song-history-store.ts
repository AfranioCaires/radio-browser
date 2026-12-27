import { z } from 'zod'
import { create } from 'zustand'

import { readStorage, writeStorage } from '@/lib/storage'

import { isSameSong, savedSongSchema, type SavedSong } from '../lib/song'

const STORAGE_KEY = 'radio-browser:songs'
const MAX_SONGS = 100

interface SongHistoryState {
  songs: SavedSong[]
  isReady: boolean
  load: () => void
  remember: (song: SavedSong) => void
  replace: (songs: SavedSong[]) => void
}

export const useSongHistoryStore = create<SongHistoryState>()((set, get) => {
  const replace = (songs: SavedSong[]) => {
    writeStorage(STORAGE_KEY, songs)
    set({ songs })
  }

  return {
    songs: [],
    isReady: false,
    load: () => {
      replace(
        readStorage(STORAGE_KEY, (value) => z.array(savedSongSchema).parse(value), []),
      )
      set({ isReady: true })
    },
    remember: (song) => {
      const others = get().songs.filter((other) => !isSameSong(other, song))
      replace([song, ...others].slice(0, MAX_SONGS))
    },
    replace,
  }
})
