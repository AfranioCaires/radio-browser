import type { ShareArtwork } from './load-share-artwork.server'

const DEFAULT_SIZE = 408
const LOGO_RATIO = 0.56

interface ShareCardArtworkProps {
  artwork: ShareArtwork | null
  initials: string
  color: string
  size?: number
  radius?: number
}

export function ShareCardArtwork({
  artwork,
  initials,
  color,
  size = DEFAULT_SIZE,
  radius = 28,
}: ShareCardArtworkProps) {
  const logoSize = Math.round(size * LOGO_RATIO)
  const frame = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: size,
    height: size,
    flexShrink: 0,
    borderRadius: radius,
    overflow: 'hidden',
    boxSizing: 'border-box',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    boxShadow: '0 24px 72px -12px rgba(0, 0, 0, 0.6)',
  } as const

  if (!artwork) {
    return (
      <div style={{ ...frame, backgroundColor: color, fontSize: size * 0.35 }}>
        {initials}
      </div>
    )
  }
  if (artwork.isFullBleed) {
    return (
      <div style={frame}>
        <img
          src={artwork.cover}
          alt=''
          width={size}
          height={size}
          style={{ objectFit: 'cover' }}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        ...frame,
        backgroundImage: `url(${artwork.plate})`,
        backgroundSize: '100% 100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          width: logoSize,
          height: logoSize,
          borderRadius: Math.round(size * 0.056),
          overflow: 'hidden',
          backgroundColor: 'white',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
        }}
      >
        <img
          src={artwork.cover}
          alt=''
          width={logoSize}
          height={logoSize}
          style={{ objectFit: 'contain' }}
        />
      </div>
    </div>
  )
}
