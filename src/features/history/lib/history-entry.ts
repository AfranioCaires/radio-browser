import { z } from 'zod'

import { stationSchema } from '@/features/stations/lib/station'

export const historyEntrySchema = z.object({
  station: stationSchema,
  playedAt: z.number(),
})

export type HistoryEntry = z.infer<typeof historyEntrySchema>
