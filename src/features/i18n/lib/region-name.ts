import type { Locale } from './locales'

export function getRegionName(code: string, locale: Locale, fallback = code) {
  try {
    return new Intl.DisplayNames(locale, { type: 'region' }).of(code) ?? fallback
  } catch {
    return fallback
  }
}
