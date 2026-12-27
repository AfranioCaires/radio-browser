import type { Translate } from '@/features/i18n/lib/translate'
import { getGenreLabel } from '@/features/stations/lib/genre-label'

export const BRAZILIAN_GENRES = ['sertanejo', 'samba', 'mpb', 'forro', 'gospel'] as const

export const MORE_GENRES = [
  'pop',
  'rock',
  'electronic',
  'hip hop',
  'jazz',
  'classical',
  'flashback',
  'news',
  'sports',
] as const

export const GENRES = [...BRAZILIAN_GENRES, ...MORE_GENRES] as const

export function getGenreFilterLabel(genre: string, t: Translate) {
  return genre === 'samba' ? t('genreSambaPagode') : getGenreLabel(genre, t)
}
