import type { ReactNode } from 'react'

import { ShareCardBrand } from './share-card-brand'

interface ShareCardProps {
  title: string
  subtitle?: string
  background: { image?: string; color: string }
  children?: ReactNode
}

export function ShareCard({ title, subtitle, background, children }: ShareCardProps) {
  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        color: 'white',
        fontFamily: 'Inter',
        fontWeight: 600,
        backgroundColor: background.color,
        ...(background.image && { backgroundImage: `url(${background.image})` }),
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 60,
          width: '100%',
          padding: '0 72px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
      >
        {children}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flex: 1,
            height: '100%',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'block',
              fontSize: 67,
              lineHeight: 1.1,
              letterSpacing: '-0.035em',
              lineClamp: 3,
              wordBreak: 'break-word',
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ marginTop: 18, fontSize: 32, fontWeight: 500, opacity: 0.8 }}>
              {subtitle}
            </div>
          )}
          <ShareCardBrand />
        </div>
      </div>
    </div>
  )
}
