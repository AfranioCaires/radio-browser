import { expect, it } from 'vitest'

import { createTranslate } from '@/features/i18n/lib/translate'
import { createStation } from '@/test/create-station'

import { getStationLabels } from './station-labels'

it('falls back to the country and to a neutral name', () => {
  const station = createStation({ name: '', state: '', tags: ['news'] })
  const labels = getStationLabels(station, createTranslate('en'), 'en')

  expect(labels.details).toBe('News · Brazil')
  expect(labels.name).not.toBe('')
})
