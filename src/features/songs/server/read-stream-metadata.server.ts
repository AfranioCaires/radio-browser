import { openPublicUrl } from '@/server/open-public-url.server'

const TIMEOUT_MS = 8_000
const METADATA_BLOCK_SIZE = 16

export function extractMetadata(stream: Buffer, audioInterval: number) {
  const blocks = stream[audioInterval]
  if (blocks === undefined) return null

  const start = audioInterval + 1
  const end = start + blocks * METADATA_BLOCK_SIZE
  if (stream.length < end) return null

  return stream.toString('utf8', start, end).replace(/\0+$/, '')
}

export async function readStreamMetadata(streamUrl: string) {
  const response = await openPublicUrl(streamUrl, {
    headers: { 'Icy-MetaData': '1', 'User-Agent': 'RadioBrowser/1.0' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  const audioInterval = Number(response.headers['icy-metaint'])

  try {
    if (!audioInterval) return ''

    let received = Buffer.alloc(0)
    for await (const chunk of response) {
      received = Buffer.concat([received, chunk as Buffer])
      const metadata = extractMetadata(received, audioInterval)
      if (metadata !== null) return metadata
    }

    return ''
  } finally {
    response.destroy()
  }
}
