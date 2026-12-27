import { settingsSchema, type Settings } from './settings'

export const SETTINGS_COOKIE = 'radio-browser-settings'

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

export function parseSettings(
  cookie: string | undefined,
  defaults: Partial<Settings> = {},
) {
  try {
    return settingsSchema.parse({
      ...defaults,
      ...JSON.parse(decodeURIComponent(cookie ?? '{}')),
    })
  } catch {
    return settingsSchema.parse(defaults)
  }
}

export function serializeSettings(settings: Settings) {
  const value = encodeURIComponent(JSON.stringify(settings))
  return `${SETTINGS_COOKIE}=${value}; Path=/; Max-Age=${ONE_YEAR_IN_SECONDS}; SameSite=Lax`
}
