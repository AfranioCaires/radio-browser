// The catalogue has no fixed list of genres: the same one is written in several ways.
const GENRE_TAGS: Record<string, string[]> = {
  sertanejo: ['sertanejo', 'sertaneja', 'sertanejo raiz'],
  samba: ['samba', 'pagode', 'samba pagode'],
  mpb: ['mpb', 'música popular brasileira'],
  forro: ['forró', 'forro'],
  gospel: ['gospel', 'louvor', 'evangelica'],
  rock: ['rock', 'classic rock', 'alternative rock'],
  electronic: ['electronic', 'dance', 'house'],
  'hip hop': ['hip hop', 'rap'],
  jazz: ['jazz', 'smooth jazz'],
  classical: ['classical', 'classical music'],
  flashback: ['flashback', 'oldies', '1980s'],
  news: ['news', 'noticias', 'notícias'],
  sports: ['sports', 'esportes', 'futebol'],
}

export function getGenreTags(genre: string) {
  return GENRE_TAGS[genre] ?? [genre]
}
