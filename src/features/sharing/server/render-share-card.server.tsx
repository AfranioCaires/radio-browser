import interLatinMedium from '@fontsource/inter/files/inter-latin-500-normal.woff2?inline'
import interLatinSemibold from '@fontsource/inter/files/inter-latin-600-normal.woff2?inline'
import interLatinExtSemibold from '@fontsource/inter/files/inter-latin-ext-600-normal.woff2?inline'
import type { ReactElement } from 'react'
import satori from 'satori'
import sharp from 'sharp'

import { DEFAULT_LOCALE } from '@/features/i18n/lib/locales'
import { createTranslate } from '@/features/i18n/lib/translate'
import { getStations } from '@/features/stations/api/get-stations'
import type { Station } from '@/features/stations/lib/station'
import { getStationColor } from '@/features/stations/lib/station-color'
import { getStationInitials } from '@/features/stations/lib/station-initials'
import { getStationLabels } from '@/features/stations/lib/station-labels'

import { HOME_CARD_BACKDROP_ID, HOME_CARD_STATIONS } from '../lib/home-card-stations'
import { loadShareArtwork } from './load-share-artwork.server'
import { ShareCard } from './share-card'
import { ShareCardArtwork } from './share-card-artwork'
import { ShareCardWall, WALL_TILE_SIZE } from './share-card-wall'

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

async function createHomeCard() {
  const stations = await getStations(HOME_CARD_STATIONS.map(({ id }) => id)).catch(
    () => [],
  )
  const tiles = await Promise.all(
    HOME_CARD_STATIONS.map(async ({ id, name }) => {
      const iconUrl = stations.find((station) => station.id === id)?.iconUrl
      return { id, name, artwork: iconUrl ? await loadShareArtwork(iconUrl) : null }
    }),
  )
  const backdrop = tiles.find(({ id }) => id === HOME_CARD_BACKDROP_ID)?.artwork?.backdrop

  return (
    <ShareCard
      title={t('appDescription')}
      background={{ ...NEUTRAL_BACKGROUND, image: backdrop }}
      wall={
        <ShareCardWall>
          {tiles.map(({ id, name, artwork }) => (
            <ShareCardArtwork
              key={id}
              artwork={artwork}
              initials={getStationInitials(name)}
              color={getStationColor(id)}
              size={WALL_TILE_SIZE}
              radius={22}
            />
          ))}
        </ShareCardWall>
      }
    />
  )
}

async function createStationCard(station: Station) {
  const artwork = station.iconUrl ? await loadShareArtwork(station.iconUrl) : null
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

async function renderCard(card: ReactElement) {
  const svg = await satori(card, { ...SIZE, fonts: FONTS })

  return sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toBuffer()
}

export async function renderStationCard(station: Station) {
  return renderCard(await createStationCard(station))
}

export async function renderHomeCard() {
  return renderCard(await createHomeCard())
}
