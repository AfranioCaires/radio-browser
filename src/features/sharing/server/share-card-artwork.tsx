import type { ShareArtwork } from './load-share-artwork.server'

const SIZE = 408

interface ShareCardArtworkProps {
  artwork: ShareArtwork | null
  initials: string
  color: string
}

export function ShareCardArtwork({ artwork, initials, color }: ShareCardArtworkProps) {
  const frame = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: SIZE,
    height: SIZE,
    flexShrink: 0,
    borderRadius: 28,
    overflow: 'hidden',
    boxShadow: '0 24px 72px -12px rgba(0, 0, 0, 0.6)',
  } as const

  if (!artwork) {
    return (
      <div style={{ ...frame, backgroundColor: color, fontSize: 144 }}>{initials}</div>
    )
  }
  if (artwork.isFullBleed) {
    return (
      <div style={frame}>
        <img src={artwork.cover} alt='' width={SIZE} height={SIZE} />
      </div>
    )
  }

  return (
    <div style={{ ...frame, backgroundImage: `url(${artwork.plate})` }}>
      <div
        style={{
          display: 'flex',
          width: 228,
          height: 228,
          borderRadius: 23,
          overflow: 'hidden',
          backgroundColor: 'white',
        }}
      >
        <img
          src={artwork.cover}
          alt=''
          width={228}
          height={228}
          style={{ objectFit: 'contain' }}
        />
      </div>
    </div>
  )
}
