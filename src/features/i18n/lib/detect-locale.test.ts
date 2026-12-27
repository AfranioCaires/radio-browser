import { expect, it } from 'vitest'

import { detectLocale } from './detect-locale'

it.each([
  ['fr-CA,fr;q=0.9,en;q=0.8', 'fr'],
  ['ja,de;q=0.5', 'de'],
  ['pt-PT', 'pt-BR'],
  ['ja', 'pt-BR'],
  [undefined, 'pt-BR'],
])('detects the language from %s', (header, locale) => {
  expect(detectLocale(header)).toBe(locale)
})
