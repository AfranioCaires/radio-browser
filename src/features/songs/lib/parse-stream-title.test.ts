import { expect, it } from 'vitest'

import { parseStreamTitle } from './parse-stream-title'

const parse = (title: string) =>
  parseStreamTitle(`StreamTitle='${title}';StreamUrl='';`, 'Rádio Aurora')

it('splits artist and title', () => {
  expect(parse('Djavan - Sina')).toEqual({ artist: 'Djavan', title: 'Sina' })
})

it('keeps apostrophes and extra dashes in the title', () => {
  expect(parse("Guns N' Roses - Sweet Child O' Mine - Live")).toEqual({
    artist: "Guns N' Roses",
    title: "Sweet Child O' Mine - Live",
  })
})

it.each([
  '',
  'Rádio Aurora',
  'Rádio Aurora - Ao vivo',
  'Ouça - www.aurora.com',
  '#Singer# - #Song#',
  ' - ',
])('ignores %j, which is not a song', (title) => {
  expect(parse(title)).toBeNull()
})
