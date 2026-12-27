import { expect, it } from 'vitest'

import { sharesWords } from './shares-words'

it.each([
  ['Chitãozinho e Xororó', 'Chitaozinho & Xororó', true],
  ['Boate Azul', 'Boate Azul (Ao Vivo)', true],
  ['Djavan', 'Paula Sergio', false],
  ['???', 'Sina', false],
])('compares %s with %s', (text, other, isShared) => {
  expect(sharesWords(text, other)).toBe(isShared)
})
