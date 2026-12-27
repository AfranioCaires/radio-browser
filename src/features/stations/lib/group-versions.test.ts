import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { groupVersions } from './group-versions'

it('joins the same station in different qualities and keeps the first one', () => {
  const stations = [
    createStation({ id: 'a', name: 'Rádio Aurora', bitrate: 64, streamUrl: 'light' }),
    createStation({ id: 'b', name: 'Radio Aurora 128k MP3', streamUrl: 'normal' }),
    createStation({
      id: 'c',
      name: 'Rádio Aurora FM (Belo Horizonte - MG)',
      bitrate: 64,
      streamUrl: 'copy',
    }),
  ]

  expect(groupVersions(stations)).toEqual([
    {
      ...stations[0],
      versions: [
        { bitrate: 128, streamUrl: 'normal' },
        { bitrate: 64, streamUrl: 'light' },
      ],
    },
  ])
})

it('offers no choice when the copies have the same quality', () => {
  const [station] = groupVersions([
    createStation({ id: 'a' }),
    createStation({ id: 'b' }),
  ])

  expect(station).toEqual(createStation({ id: 'a' }))
})

it.each([
  ['another site', { homepage: 'https://other.example' }],
  ['another state', { state: 'Bahia' }],
  ['another country', { countryCode: 'PT' }],
  ['another name', { name: 'Rádio Aurora 2' }],
])('keeps stations from %s apart', (_case, difference) => {
  const stations = [createStation({ id: 'a' }), createStation({ id: 'b', ...difference })]

  expect(groupVersions(stations)).toEqual(stations)
})

it('does not join stations without a site', () => {
  const stations = ['a', 'b'].map((id) => createStation({ id, homepage: '' }))

  expect(groupVersions(stations)).toEqual(stations)
})
