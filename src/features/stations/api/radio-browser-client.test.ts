import { beforeEach, expect, it, vi } from 'vitest'

const respond = (status = 200) => Response.json({ status }, { status })
const request = vi.fn<typeof fetch>()
const getHosts = () =>
  request.mock.calls.map(([url]) => new URL(String(url)).hostname.split('.')[0])

async function loadClient() {
  vi.resetModules()
  return (await import('./radio-browser-client')).fetchRadioBrowser
}

beforeEach(() => {
  request.mockReset()
  vi.stubGlobal('fetch', request)
})

it('moves to the other server when one fails and stays there', async () => {
  const fetchRadioBrowser = await loadClient()
  request
    .mockRejectedValueOnce(new TypeError('offline'))
    .mockImplementation(async () => respond())

  await fetchRadioBrowser('stats')
  await fetchRadioBrowser('stats')

  expect(getHosts()).toEqual(['de1', 'fi1', 'fi1'])
})

it('fails when no server answers', async () => {
  const fetchRadioBrowser = await loadClient()
  request.mockImplementation(async () => respond(502))

  await expect(fetchRadioBrowser('stats')).rejects.toThrow('502')
  expect(getHosts()).toEqual(['de1', 'fi1'])
})

it('does not try again when the search was cancelled', async () => {
  const fetchRadioBrowser = await loadClient()
  const controller = new AbortController()
  request.mockImplementation(async () => {
    controller.abort()
    throw controller.signal.reason
  })

  await expect(fetchRadioBrowser('stats', {}, controller.signal)).rejects.toThrow(
    'aborted',
  )
  expect(request).toHaveBeenCalledOnce()
})
