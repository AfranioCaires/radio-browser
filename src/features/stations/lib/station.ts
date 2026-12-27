import { z } from 'zod'

export const stationSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  streamUrl: z.string(),
  homepage: z.string().catch(''),
  iconUrl: z.string().catch(''),
  tags: z.array(z.string()).catch([]),
  countryCode: z.string().catch(''),
  state: z.string().catch(''),
  bitrate: z.number().catch(0),
  versions: z
    .array(z.object({ bitrate: z.number(), streamUrl: z.string() }))
    .optional()
    .catch(undefined),
})

export interface Station extends z.infer<typeof stationSchema> {
  /** Only in a search by location. The schema drops it when a saved station is read. */
  distanceKm?: number
}
