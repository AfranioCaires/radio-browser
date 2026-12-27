// @vitest-environment node
import http from 'node:http'
import type { AddressInfo } from 'node:net'

import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import { isPublicAddress, openPublicUrl } from './open-public-url.server'

describe('isPublicAddress', () => {
  it.each(['8.8.8.8', '203.0.112.9', '2606:4700::1111'])('allows %s', (address) => {
    expect(isPublicAddress(address)).toBe(true)
  })

  it.each([
    '127.0.0.1',
    '10.1.2.3',
    '172.20.0.1',
    '192.168.0.10',
    '169.254.169.254',
    '0.0.0.0',
    '::1',
    '::ffff:127.0.0.1',
    'fd00::1',
    'fe80::1',
    'localhost',
  ])('blocks %s', (address) => {
    expect(isPublicAddress(address)).toBe(false)
  })
})

describe('openPublicUrl', () => {
  const onRequest = vi.fn()
  const server = http.createServer((_request, response) => {
    onRequest()
    response.end('secret')
  })
  const signal = AbortSignal.timeout(5_000)

  beforeAll(() => new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve)))
  afterAll(() => server.close())

  it.each(['127.0.0.1', 'localhost', '2130706433', '0x7f.1'])(
    'never reaches this machine through %s',
    async (host) => {
      const { port } = server.address() as AddressInfo

      await expect(openPublicUrl(`http://${host}:${port}/`, { signal })).rejects.toThrow(
        'is not public',
      )
      expect(onRequest).not.toHaveBeenCalled()
    },
  )

  it('refuses other protocols', async () => {
    await expect(openPublicUrl('file:///etc/passwd', { signal })).rejects.toThrow(
      'Only web addresses',
    )
  })
})
