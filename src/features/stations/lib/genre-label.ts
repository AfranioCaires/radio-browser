import type { Translate } from '@/features/i18n/lib/translate'
import type { MessageKey } from '@/features/i18n/messages/pt-br'
import { capitalize } from '@/lib/capitalize'

const TRANSLATED_GENRES: Record<string, MessageKey> = {
  news: 'genreNews',
  sports: 'genreSports',
  'classic rock': 'genreClassicRock',
  electronic: 'genreElectronic',
  classical: 'genreClassical',
  flashback: 'genreFlashback',
}

const PROPER_NAMES: Record<string, string> = { mpb: 'MPB', lofi: 'Lo-fi', forro: 'Forró' }

export function getGenreLabel(tag: string, t: Translate) {
  const genre = tag.toLowerCase()
  const messageKey = TRANSLATED_GENRES[genre]
  if (messageKey) return t(messageKey)

  return PROPER_NAMES[genre] ?? capitalize(tag)
}
