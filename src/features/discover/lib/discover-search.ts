import { z } from 'zod'

import { STATION_SORTS } from '@/features/stations/api/search-stations'
import { STATION_LANGUAGES } from '@/features/stations/lib/station-language'
import { STATION_QUALITIES } from '@/features/stations/lib/station-quality'

import { GENRES } from './genres'

export const ANY_COUNTRY = 'all'
export const NEARBY = 'near'

export const discoverSearchSchema = z.object({
  q: z.string().optional().catch(undefined),
  country: z
    .string()
    .regex(/^([A-Z]{2}|all|near)$/)
    .optional()
    .catch(undefined),
  state: z.string().min(1).optional().catch(undefined),
  language: z.enum(STATION_LANGUAGES).optional().catch(undefined),
  quality: z.enum(STATION_QUALITIES).optional().catch(undefined),
  genre: z.enum(GENRES).optional().catch(undefined),
  sort: z.enum(STATION_SORTS).optional().catch(undefined),
})

export type DiscoverSearch = z.infer<typeof discoverSearchSchema>
