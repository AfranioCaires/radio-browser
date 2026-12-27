import { z } from 'zod'
import { create } from 'zustand'

import { readStorage, writeStorage } from '@/lib/storage'

import { isSameSong, savedSongSchema, type SavedSong } from '../lib/song'

const STORAGE_KEY = 'radio-browser:songs'
const MAX_SONGS = 100

type SongCover = Pick<SavedSong, 'coverUrl' | 'appleMusicUrl'>

interface SongHistoryState {
  songs: SavedSong[]
  isReady: boolean
  load: () => void
  remember: (song: SavedSong) => void
  addCover: (song: SavedSong, cover: SongCover) => void
  remove: (song: SavedSong) => void
  replace: (songs: SavedSong[]) => void
}

export const useSongHistoryStore = create<SongHistoryState>()((set, get) => {
  const replace = (songs: SavedSong[]) => {
    writeStorage(STORAGE_KEY, songs)
    set({ songs })
  }

  const getOthers = (song: SavedSong) =>
    get().songs.filter((other) => !isSameSong(other, song))

  return {
    songs: [],
    isReady: false,
    load: () => {
      replace(
        readStorage(STORAGE_KEY, (value) => z.array(savedSongSchema).parse(value), []),
      )
      set({ isReady: true })
    },
    remember: (song) => replace([song, ...getOthers(song)].slice(0, MAX_SONGS)),
    remove: (song) => replace(getOthers(song)),
    addCover: (song, cover) =>
      replace(
        get().songs.map((item) =>
          isSameSong(item, song) ? { ...item, ...cover } : item,
        ),
      ),
    replace,
  }
})
