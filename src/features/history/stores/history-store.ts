import { z } from 'zod'
import { create } from 'zustand'

import type { Station } from '@/features/stations/lib/station'
import { readStorage, writeStorage } from '@/lib/storage'

import { historyEntrySchema, type HistoryEntry } from '../lib/history-entry'

const STORAGE_KEY = 'radio-browser:history'
const MAX_ENTRIES = 100

interface HistoryState {
  entries: HistoryEntry[]
  isReady: boolean
  load: () => void
  remember: (station: Station) => void
  remove: (id: string) => void
  replace: (entries: HistoryEntry[]) => void
}

export const useHistoryStore = create<HistoryState>()((set, get) => {
  const replace = (entries: HistoryEntry[]) => {
    writeStorage(STORAGE_KEY, entries)
    set({ entries })
  }
  const getOthers = (id: string) =>
    get().entries.filter(({ station }) => station.id !== id)

  return {
    entries: [],
    isReady: false,
    load: () =>
      set({
        entries: readStorage(
          STORAGE_KEY,
          (value) => z.array(historyEntrySchema).parse(value),
          [],
        ),
        isReady: true,
      }),
    remember: (station) =>
      replace(
        [{ station, playedAt: Date.now() }, ...getOthers(station.id)].slice(
          0,
          MAX_ENTRIES,
        ),
      ),
    remove: (id) => replace(getOthers(id)),
    replace,
  }
})
