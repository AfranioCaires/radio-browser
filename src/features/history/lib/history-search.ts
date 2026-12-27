import { z } from 'zod'

export const HISTORY_LISTS = ['stations', 'songs'] as const

export type HistoryList = (typeof HISTORY_LISTS)[number]

export const historySearchSchema = z.object({
  show: z.enum(HISTORY_LISTS).optional().catch(undefined),
})
