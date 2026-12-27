import type { SavedSong } from './song'

export function getSongLinks({ title, artist, appleMusicUrl }: SavedSong) {
  const search = encodeURIComponent(`${artist} ${title}`)

  return [
    {
      label: 'Apple Music',
      iconUrl: '/brands/apple-music.svg',
      url: appleMusicUrl ?? `https://music.apple.com/search?term=${search}`,
    },
    {
      label: 'Spotify',
      iconUrl: '/brands/spotify.svg',
      url: `https://open.spotify.com/search/${search}`,
    },
    {
      label: 'YouTube',
      iconUrl: '/brands/youtube.svg',
      url: `https://www.youtube.com/results?search_query=${search}`,
    },
  ]
}
