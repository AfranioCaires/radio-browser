import { openPublicUrl } from './open-public-url.server'

const TIMEOUT_MS = 6_000
const MAX_BYTES = 4_000_000

export async function downloadImage(url: string) {
  const response = await openPublicUrl(url, {
    headers: { 'User-Agent': 'RadioBrowser/1.0' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of response) {
    chunks.push(chunk as Buffer)
    size += (chunk as Buffer).length
    if (size > MAX_BYTES) {
      response.destroy()
      throw new Error('Image is too large')
    }
  }

  return Buffer.concat(chunks)
}
