import { DEFAULT_LOCALE, LOCALES, type Locale } from './locales'

export function detectLocale(acceptLanguage: string | undefined): Locale {
  const languages = (acceptLanguage ?? '')
    .split(',')
    .map((entry) => entry.split(';')[0]?.trim().split('-')[0]?.toLowerCase())

  for (const language of languages) {
    const match = LOCALES.find((locale) => locale.split('-')[0] === language)
    if (match) return match
  }

  return DEFAULT_LOCALE
}
