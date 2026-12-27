import type { ComponentProps } from 'react'

export function BackwardIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden {...props}>
      <path
        d='M3 6.2v11.6a1 1 0 0 0 1.55.83L12 13.7v4.1a1 1 0 0 0 1.55.83l8.6-5.8a1 1 0 0 0 0-1.66l-8.6-5.8A1 1 0 0 0 12 6.2v4.1L4.55 5.37A1 1 0 0 0 3 6.2Z'
        transform='matrix(-1 0 0 1 24 0)'
      />
    </svg>
  )
}
