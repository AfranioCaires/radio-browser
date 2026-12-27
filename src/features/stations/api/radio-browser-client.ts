import { getServers } from '../lib/servers'

const SERVERS = getServers(import.meta.env.VITE_RADIO_CLIENT_URL)
const TIMEOUT_MS = 8_000

let current = 0

async function fetchFrom(
  server: string,
  path: string,
  params: Record<string, string>,
  signal?: AbortSignal,
) {
  const url = new URL(path, server)
  url.search = new URLSearchParams(params).toString()

  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })
  if (!response.ok) throw new Error(`Radio Browser answered ${response.status}`)

  return response.json()
}

export async function fetchRadioBrowser(
  path: string,
  params: Record<string, string> = {},
  signal?: AbortSignal,
): Promise<unknown> {
  const first = current
  let failure: unknown

  for (let attempt = 0; attempt < SERVERS.length; attempt++) {
    const index = (first + attempt) % SERVERS.length
    try {
      const data = await fetchFrom(SERVERS[index]!, path, params, signal)
      // The next requests go straight to the server that works.
      current = index
      return data
    } catch (error) {
      signal?.throwIfAborted()
      failure = error
    }
  }

  throw failure
}
