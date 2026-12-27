import { normalizeText } from '@/lib/normalize-text'

import type { Station } from './station'

const QUALITY_WORDS = /\b\d+\s?k(bps)?\b|\b(aac|mp3|ogg|flac)\b/g
// As in "FM 92.9 MHz ZYC690 (Belo Horizonte - MG)".
const BROADCAST_WORDS = /\([^()]* - [a-z]{2}\)|\b(fm|mhz|zy[a-z]\d+)\b/g

function getHost(address: string) {
  return /^https?:\/\/(?:www\.)?([^/:?#]+)/i.exec(address)?.[1]?.toLowerCase() ?? ''
}

// The name alone is not enough: many cities have a different "Radio Capital".
function getStationKey({ id, name, countryCode, state, homepage }: Station) {
  const host = getHost(homepage)
  const plainName = normalizeText(name)
    .replace(QUALITY_WORDS, '')
    .replace(BROADCAST_WORDS, '')
    .replace(/[^\p{L}\p{N}]/gu, '')
  if (!host || !plainName) return id

  return [countryCode, state, host, plainName].join('|')
}

function mergeVersions(group: Station[]): Station[] {
  const [first] = group
  if (!first || group.length === 1) return group

  const byBitrate = new Map(
    group
      .filter(({ bitrate }) => bitrate > 0)
      .toReversed()
      .map(({ bitrate, streamUrl }) => [bitrate, { bitrate, streamUrl }]),
  )
  const versions = [...byBitrate.values()].toSorted((a, b) => b.bitrate - a.bitrate)

  return [versions.length > 1 ? { ...first, versions } : first]
}

export function groupVersions(stations: Station[]) {
  const groups = new Map<string, Station[]>()
  for (const station of stations) {
    const key = getStationKey(station)
    groups.set(key, [...(groups.get(key) ?? []), station])
  }

  return [...groups.values()].flatMap(mergeVersions)
}
