import { expect, it } from 'vitest'

import { validateStationForm } from './station-form'

const valid = { name: 'Aurora', streamUrl: 'https://aurora.example/live', homepage: '' }

it.each([
  ['a complete form', {}, {}],
  ['a numeric address', { streamUrl: 'http://203.0.113.9:8000/live' }, {}],
  ['an empty name', { name: '' }, { name: 'nameRequired' }],
  ['a broken address', { streamUrl: 'aurora' }, { streamUrl: 'addressInvalid' }],
  ['a script', { homepage: 'javascript:alert(1)' }, { homepage: 'addressInvalid' }],
])('checks %s', (_case, changes, errors) => {
  expect(validateStationForm({ ...valid, ...changes })).toEqual(errors)
})
