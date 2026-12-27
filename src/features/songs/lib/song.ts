import { z } from 'zod'

export const songSchema = z.object({ title: z.string(), artist: z.string() })

export type Song = z.infer<typeof songSchema>
