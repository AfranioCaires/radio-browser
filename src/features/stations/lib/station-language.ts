// People type the language by hand, so each one is found by the part its spellings share.
export const LANGUAGE_TERMS = {
  pt: 'portug',
  en: 'english',
  es: 'spanish',
  fr: 'french',
  de: 'german',
  it: 'italian',
  ja: 'japanese',
  zh: 'chinese',
  ar: 'arabic',
  ru: 'russian',
  el: 'greek',
  nl: 'dutch',
  pl: 'polish',
} as const

export type StationLanguage = keyof typeof LANGUAGE_TERMS

export const STATION_LANGUAGES = Object.keys(LANGUAGE_TERMS) as StationLanguage[]
