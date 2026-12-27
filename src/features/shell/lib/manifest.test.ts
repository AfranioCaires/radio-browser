import { expect, it } from 'vitest'

import { createManifest } from './manifest'

it('gives the Android navigation bar the colour of the theme', () => {
  expect(createManifest('light').theme_color).toBe('#ffffff')
  expect(createManifest('dark').theme_color).toBe('#1a1a1a')
  expect(JSON.stringify(createManifest('auto'))).not.toContain('theme_color')
})
