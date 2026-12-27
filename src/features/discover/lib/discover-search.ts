import { z } from 'zod'

import { STATION_SORTS } from '@/features/stations/api/search-stations'

export const ANY_COUNTRY = 'all'

export const GENRES = [
  'jazz',
  'mpb',
  'samba',
  'sertanejo',
  'rock',
  'pop',
  'news',
] as const

export const discoverSearchSchema = z.object({
  q: z.string().optional().catch(undefined),
  country: z
    .string()
    .regex(/^([A-Z]{2}|all)$/)
    .optional()
    .catch(undefined),
  genre: z.enum(GENRES).optional().catch(undefined),
  sort: z.enum(STATION_SORTS).optional().catch(undefined),
})

export type DiscoverSearch = z.infer<typeof discoverSearchSchema>
