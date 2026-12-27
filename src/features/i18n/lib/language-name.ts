import { capitalize } from '@/lib/capitalize'

import type { Locale } from './locales'

export function getLanguageName(code: string, locale: Locale) {
  const name = new Intl.DisplayNames(locale, { type: 'language' }).of(code) ?? code
  return capitalize(name)
}
