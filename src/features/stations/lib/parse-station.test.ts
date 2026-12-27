import { expect, it } from 'vitest'

import { parseStation } from './parse-station'

it('cleans what people typed into the catalogue', () => {
  expect(
    parseStation({
      stationuuid: 'a',
      name: '\t Rádio  Aurora ',
      url: 'http://a.example/',
      url_resolved: '',
      favicon: 'data:image/png;base64,xx',
      tags: 'jazz, ,bossa nova',
      countrycode: 'br',
      homepage: null,
    }),
  ).toMatchObject({
    name: 'Rádio Aurora',
    streamUrl: 'http://a.example/',
    iconUrl: '',
    tags: ['jazz', 'bossa nova'],
    countryCode: 'BR',
    homepage: '',
  })
})
