import { expect, it } from 'vitest'

import { settingsSchema } from './settings'
import { parseSettings, serializeSettings, SETTINGS_COOKIE } from './settings-cookie'

it('reads back what it wrote', () => {
  const settings = settingsSchema.parse({
    theme: 'light',
    locale: 'de',
    fadeSound: false,
  })
  const [cookie = ''] = serializeSettings(settings).split(';')

  expect(parseSettings(cookie.slice(SETTINGS_COOKIE.length + 1))).toEqual(settings)
})

it.each(['%', 'null', 'not json'])('falls back to the defaults for %j', (cookie) => {
  expect(parseSettings(cookie, { locale: 'fr' })).toMatchObject({
    theme: 'dark',
    locale: 'fr',
  })
})

it('replaces only the invalid values', () => {
  const cookie = encodeURIComponent(JSON.stringify({ theme: 'pink', homeCountry: 'PT' }))
  expect(parseSettings(cookie)).toMatchObject({ theme: 'dark', homeCountry: 'PT' })
})
