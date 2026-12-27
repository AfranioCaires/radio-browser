import type { ReactNode } from 'react'

export const WALL_TILE_SIZE = 171

export function ShareCardWall({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 19,
        rowGap: 8,
        position: 'absolute',
        top: -18,
        left: 648,
        width: 556,
        transform: 'rotate(-8deg) scale(1.12)',
      }}
    >
      {children}
    </div>
  )
}
