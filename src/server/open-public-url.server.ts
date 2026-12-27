import { lookup as dnsLookup } from 'node:dns'
import http, { type IncomingMessage } from 'node:http'
import https from 'node:https'
import { BlockList, isIP, type LookupFunction } from 'node:net'

const MAX_REDIRECTS = 4

const privateAddresses = new BlockList()
for (const [network, prefix] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['224.0.0.0', 3],
] as const) {
  privateAddresses.addSubnet(network, prefix, 'ipv4')
}

export function isPublicAddress(address: string) {
  const version = isIP(address)
  if (version === 4) return !privateAddresses.check(address, 'ipv4')

  // Every public IPv6 address in use today starts with 2 or 3.
  return version === 6 && /^[23]/.test(address)
}

// Checked while connecting, so a domain cannot pass a check and then point somewhere else.
const lookupPublicAddress: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, [])
    const allowed = addresses.filter(({ address }) => isPublicAddress(address))
    if (allowed.length === 0) return callback(new Error(`${hostname} is not public`), [])
    if (options.all) return callback(null, allowed)

    callback(null, allowed[0]!.address, allowed[0]!.family)
  })
}

interface OpenOptions {
  headers?: Record<string, string>
  signal: AbortSignal
}

export async function openPublicUrl(
  address: string,
  options: OpenOptions,
  redirects = MAX_REDIRECTS,
): Promise<IncomingMessage> {
  const url = new URL(address)
  const hostname = url.hostname.replace(/^\[|\]$/g, '')
  if (!/^https?:$/.test(url.protocol)) throw new Error('Only web addresses are allowed')
  if (isIP(hostname) && !isPublicAddress(hostname))
    throw new Error(`${hostname} is not public`)

  const client = url.protocol === 'https:' ? https : http
  const response = await new Promise<IncomingMessage>((resolve, reject) => {
    client
      .get(url, { ...options, lookup: lookupPublicAddress }, resolve)
      .on('error', reject)
  })

  const { statusCode = 500, headers } = response
  if (statusCode >= 300 && statusCode < 400 && headers.location && redirects > 0) {
    response.destroy()
    return openPublicUrl(new URL(headers.location, url).href, options, redirects - 1)
  }
  if (statusCode !== 200) {
    response.destroy()
    throw new Error(`${url.host} answered ${statusCode}`)
  }

  return response
}
