import type { MessageKey } from '@/features/i18n/messages/pt-br'

export const STATION_QUALITIES = ['high', 'normal', 'light'] as const

export type StationQuality = (typeof STATION_QUALITIES)[number]

// Zero means the station did not say, so the lightest range starts at one.
export const QUALITY_RANGES: Record<StationQuality, { min: number; max?: number }> = {
  high: { min: 192 },
  normal: { min: 65, max: 191 },
  light: { min: 1, max: 64 },
}

export const QUALITY_MESSAGES: Record<StationQuality, MessageKey> = {
  high: 'qualityHigh',
  normal: 'qualityNormal',
  light: 'qualityLight',
}

export function getStationQuality(bitrate: number): StationQuality {
  if (bitrate >= QUALITY_RANGES.high.min) return 'high'

  return bitrate >= QUALITY_RANGES.normal.min ? 'normal' : 'light'
}
