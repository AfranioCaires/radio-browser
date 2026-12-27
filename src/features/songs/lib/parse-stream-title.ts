import type { Song } from './song'

const NOT_A_SONG = /#\w+#|https?:|www\.|\.com|^(unknown|advert|spot|vinheta|jingle)/i

export function parseStreamTitle(metadata: string, stationName: string): Song | null {
  const streamTitle = /StreamTitle='(.*?)';/s.exec(metadata)?.[1] ?? ''
  const [artist = '', ...rest] = streamTitle.split(' - ').map((part) => part.trim())
  const title = rest.join(' - ')
  if (!artist || !title || NOT_A_SONG.test(streamTitle)) return null

  const names = [artist, title].map((part) => part.toLowerCase())
  return names.includes(stationName.trim().toLowerCase()) ? null : { title, artist }
}
