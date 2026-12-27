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

export type Station = z.infer<typeof stationSchema>
