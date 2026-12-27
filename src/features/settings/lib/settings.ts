import { z } from 'zod'

import { DEFAULT_LOCALE, LOCALES } from '@/features/i18n/lib/locales'

export const THEMES = ['auto', 'light', 'dark'] as const

export const NAVIGATIONS = ['sidebar', 'floating'] as const
export const PLAYER_PLACEMENTS = ['bottom', 'side'] as const

export type Theme = (typeof THEMES)[number]

export const settingsSchema = z.object({
  theme: z.enum(THEMES).catch('dark'),
  stationColor: z.boolean().catch(true),
  locale: z.enum(LOCALES).catch(DEFAULT_LOCALE),
  homeCountry: z
    .string()
    .regex(/^([A-Z]{2})?$/)
    .catch('BR'),
  fadeSound: z.boolean().catch(true),
  reconnect: z.boolean().catch(true),
  switchWhenOffAir: z.boolean().catch(true),
  rememberStation: z.boolean().catch(true),
  haptics: z.boolean().catch(true),
  navigation: z.enum(NAVIGATIONS).catch('sidebar'),
  playerPlacement: z.enum(PLAYER_PLACEMENTS).catch('bottom'),
  sidebarOpen: z.boolean().catch(true),
})

export type Settings = z.infer<typeof settingsSchema>
