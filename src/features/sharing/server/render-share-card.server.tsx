import interLatinMedium from '@fontsource/inter/files/inter-latin-500-normal.woff2?inline'
import interLatinSemibold from '@fontsource/inter/files/inter-latin-600-normal.woff2?inline'
import interLatinExtSemibold from '@fontsource/inter/files/inter-latin-ext-600-normal.woff2?inline'
import satori from 'satori'
import sharp from 'sharp'

import { DEFAULT_LOCALE } from '@/features/i18n/lib/locales'
import { createTranslate } from '@/features/i18n/lib/translate'
import type { Station } from '@/features/stations/lib/station'
import { getStationColor } from '@/features/stations/lib/station-color'
import { getStationInitials } from '@/features/stations/lib/station-initials'
import { getStationLabels } from '@/features/stations/lib/station-labels'

import { loadShareArtwork } from './load-share-artwork.server'
import { ShareCard } from './share-card'
import { ShareCardArtwork } from './share-card-artwork'

const SIZE = { width: 1200, height: 630 }
const NEUTRAL_BACKGROUND = { color: '#262626' }

const decodeFont = (dataUri: string) => Buffer.from(dataUri.split(',')[1] ?? '', 'base64')

const FONTS = [
  { name: 'Inter', data: decodeFont(interLatinSemibold), weight: 600 as const },
  { name: 'Inter', data: decodeFont(interLatinMedium), weight: 500 as const },
  {
    name: 'Inter Extended',
    data: decodeFont(interLatinExtSemibold),
    weight: 600 as const,
  },
]

const t = createTranslate(DEFAULT_LOCALE)

function canDraw(text: string) {
  return (
    /^[\p{Script=Latin}\p{Script=Common}]*$/u.test(text) &&
    !/\p{Extended_Pictographic}/u.test(text)
  )
}

function createCard(
  station: Station | null,
  artwork: Awaited<ReturnType<typeof loadShareArtwork>>,
) {
  if (!station)
    return <ShareCard title={t('appDescription')} background={NEUTRAL_BACKGROUND} />

  const { name, details } = getStationLabels(station, t, DEFAULT_LOCALE)
  const color = getStationColor(station.id)

  return (
    <ShareCard
      title={canDraw(name) ? name : t('appDescription')}
      subtitle={canDraw(details) ? details : undefined}
      background={{ image: artwork?.backdrop, color }}
    >
      <ShareCardArtwork
        artwork={artwork}
        initials={getStationInitials(station.name)}
        color={color}
      />
    </ShareCard>
  )
}

export async function renderShareCard(station: Station | null) {
  const artwork = station?.iconUrl ? await loadShareArtwork(station.iconUrl) : null
  const svg = await satori(createCard(station, artwork), { ...SIZE, fonts: FONTS })

  return sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toBuffer()
}
