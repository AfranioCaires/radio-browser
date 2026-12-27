import type { ComponentProps } from 'react'

export function PauseIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden {...props}>
      <rect x='5' y='4' width='5' height='16' rx='1.5' />
      <rect x='14' y='4' width='5' height='16' rx='1.5' />
    </svg>
  )
}
