import type { ComponentProps } from 'react'

export function SpeakerIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden {...props}>
      <path d='M11 5 6 9H3v6h3l5 4z' />
      <path
        d='M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        strokeLinecap='round'
      />
    </svg>
  )
}
