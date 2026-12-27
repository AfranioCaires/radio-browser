import { de } from '../messages/de'
import { en } from '../messages/en'
import { es } from '../messages/es'
import { fr } from '../messages/fr'
import { ptBR, type MessageKey, type Messages } from '../messages/pt-br'
import type { Locale } from './locales'

const MESSAGES: Record<Locale, Messages> = { 'pt-BR': ptBR, en, es, fr, de }

export type MessageParams = Record<string, string | number>

export type Translate = (key: MessageKey, params?: MessageParams) => string

export function createTranslate(locale: Locale): Translate {
  return (key, params = {}) =>
    MESSAGES[locale][key].replace(/\{(\w+)\}/g, (match, name: string) =>
      String(params[name] ?? match),
    )
}
