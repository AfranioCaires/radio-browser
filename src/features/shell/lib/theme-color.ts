import type { Rgb } from '@/features/stations/lib/station-tint'

export type Scheme = 'light' | 'dark'

// The same numbers as the station backdrop and the colours in app.css, which this bar has to match.
const COVER_OPACITY = 0.9
const SCHEMES = {
  light: { background: 255, shade: 255, shadeOpacity: 0.66 },
  dark: { background: 10, shade: 0, shadeOpacity: 0.58 },
}

export function getThemeColor(scheme: Scheme, tint: Rgb | null) {
  const { background, shade, shadeOpacity } = SCHEMES[scheme]
  const getLitChannel = (channel: number) => {
    const cover = channel * COVER_OPACITY + background * (1 - COVER_OPACITY)
    return Math.round(cover * (1 - shadeOpacity) + shade * shadeOpacity)
  }
  const channels = tint?.map(getLitChannel) ?? [background, background, background]

  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}
