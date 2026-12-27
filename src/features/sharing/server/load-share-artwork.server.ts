import sharp from 'sharp'

import { isFullBleed } from '@/features/stations/lib/is-full-bleed'
import { openPublicUrl } from '@/server/open-public-url.server'

const TIMEOUT_MS = 6_000
const MAX_BYTES = 4_000_000
const PLATE_BRIGHTNESS = 0.86

async function download(url: string) {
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

function toDataUri(image: Buffer) {
  return `data:image/png;base64,${image.toString('base64')}`
}

export async function loadShareArtwork(url: string) {
  try {
    const source = await download(url)
    const { width = 0, height = 0 } = await sharp(source).metadata()
    // One pipeline only keeps its last resize, so shrinking has to be a separate step.
    const thumbnail = await sharp(source)
      .flatten({ background: 'white' })
      .resize(96, 96, { fit: 'cover' })
      .blur(9)
      .modulate({ saturation: 1.5 })
      .png()
      .toBuffer()
    const enlarge = (outputWidth: number, outputHeight: number, brightness = 1) =>
      sharp(thumbnail)
        .modulate({ brightness })
        .resize(outputWidth, outputHeight, { fit: 'cover' })
        .png()
        .toBuffer()

    const [cover, plate, backdrop] = await Promise.all([
      sharp(source).resize(408, 408, { fit: 'inside' }).png().toBuffer(),
      enlarge(408, 408, PLATE_BRIGHTNESS),
      enlarge(1200, 630),
    ])

    return {
      cover: toDataUri(cover),
      plate: toDataUri(plate),
      backdrop: toDataUri(backdrop),
      isFullBleed: isFullBleed(width, height),
    }
  } catch {
    return null
  }
}

export type ShareArtwork = NonNullable<Awaited<ReturnType<typeof loadShareArtwork>>>
