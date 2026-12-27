import type { ComponentProps } from 'react'

export function SpeakerMutedIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden {...props}>
      <path d='M11 5 6 9H3v6h3l5 4z' />
      <path
        d='m22 9-6 6M16 9l6 6'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        strokeLinecap='round'
      />
    </svg>
  )
}
