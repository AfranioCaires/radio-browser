import sharp from 'sharp'

import { isFullBleed } from '@/features/stations/lib/is-full-bleed'
import { downloadImage } from '@/server/download-image.server'

const PLATE_BRIGHTNESS = 0.86

function toDataUri(image: Buffer) {
  return `data:image/png;base64,${image.toString('base64')}`
}

export async function loadShareArtwork(url: string) {
  try {
    const source = await downloadImage(url)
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
      enlarge(204, 204, PLATE_BRIGHTNESS),
      enlarge(600, 315),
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
