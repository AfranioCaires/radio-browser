import sharp from 'sharp'

import { downloadImage } from '@/server/download-image.server'

const SIZE = 100
// The part of the blurred cover that sits behind the top of the page.
const TOP_STRIP = { left: 20, top: 5, width: 60, height: 30 }

export async function loadStationTint(url: string) {
  try {
    const strip = await sharp(await downloadImage(url))
      .flatten({ background: 'white' })
      .resize(SIZE, SIZE, { fit: 'cover' })
      .png()
      .toBuffer()
    const pixel = await sharp(strip)
      .extract(TOP_STRIP)
      .resize(1, 1, { fit: 'fill' })
      .modulate({ saturation: 1.5 })
      .removeAlpha()
      .toColourspace('srgb')
      .raw()
      .toBuffer()

    return [...pixel]
  } catch {
    return null
  }
}
