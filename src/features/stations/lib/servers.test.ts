import { expect, it } from 'vitest'

import { getServers } from './servers'

const DE1 = 'https://de1.api.radio-browser.info/json/'
const FI1 = 'https://fi1.api.radio-browser.info/json/'

it.each([
  ['nothing', undefined, [DE1, FI1]],
  ['a public server', 'https://fi1.api.radio-browser.info/json', [FI1, DE1]],
  ['a private server', 'https://radio.example/json', ['https://radio.example/json/']],
])('with %s configured', (_case, configured, servers) => {
  expect(getServers(configured)).toEqual(servers)
})
