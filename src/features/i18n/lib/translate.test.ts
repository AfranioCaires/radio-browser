import { describe, expect, it } from 'vitest'

import { de } from '../messages/de'
import { en } from '../messages/en'
import { es } from '../messages/es'
import { fr } from '../messages/fr'
import { ptBR, type Messages } from '../messages/pt-br'
import { createTranslate } from './translate'

const describeMessages = (messages: Messages) =>
  Object.entries(messages).map(([key, text]) => ({
    key,
    isEmpty: text === '',
    params: (text.match(/\{\w+\}/g) ?? []).toSorted(),
  }))

const byKey = (a: { key: string }, b: { key: string }) => a.key.localeCompare(b.key)

describe('messages', () => {
  it.each(Object.entries({ en, es, fr, de }))('%s matches Portuguese', (_, messages) => {
    expect(describeMessages(messages).toSorted(byKey)).toEqual(
      describeMessages(ptBR).toSorted(byKey),
    )
  })
})

it('fills in the values', () => {
  const t = createTranslate('pt-BR')
  expect(t('resultsFor', { query: 'jazz' })).toBe('Resultados para “jazz”')
})
