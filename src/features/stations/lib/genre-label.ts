import type { Translate } from '@/features/i18n/lib/translate'
import type { MessageKey } from '@/features/i18n/messages/pt-br'

const TRANSLATED_GENRES: Record<string, MessageKey> = {
  news: 'genreNews',
  sports: 'genreSports',
  'classic rock': 'genreClassicRock',
}

const PROPER_NAMES: Record<string, string> = { mpb: 'MPB', lofi: 'Lo-fi' }

export function getGenreLabel(tag: string, t: Translate) {
  const genre = tag.toLowerCase()
  const messageKey = TRANSLATED_GENRES[genre]
  if (messageKey) return t(messageKey)

  return PROPER_NAMES[genre] ?? tag.charAt(0).toUpperCase() + tag.slice(1)
}
