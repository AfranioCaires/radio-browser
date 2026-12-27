import type { Song } from './song'

export function getSongLinks({ title, artist }: Song) {
  const search = encodeURIComponent(`${artist} ${title}`)

  return [
    { label: 'Spotify', url: `https://open.spotify.com/search/${search}` },
    { label: 'Apple Music', url: `https://music.apple.com/search?term=${search}` },
    { label: 'YouTube', url: `https://www.youtube.com/results?search_query=${search}` },
  ]
}
