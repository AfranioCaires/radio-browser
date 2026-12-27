import type { MouseEvent } from 'react'

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'

function animateIcon(
  event: MouseEvent<HTMLElement>,
  keyframes: Keyframe[],
  duration: number,
) {
  // Keyboard activation reports zero clicks. Repeated keys should feel instant.
  const isKeyboard = event.detail === 0
  if (isKeyboard || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  event.currentTarget
    .querySelector('svg')
    ?.animate(keyframes, { duration, easing: EASE_OUT })
}

export function nudge(event: MouseEvent<HTMLElement>, direction: 1 | -1) {
  animateIcon(
    event,
    [
      { translate: '0' },
      { translate: `${direction * 4}px`, offset: 0.35 },
      { translate: '0' },
    ],
    260,
  )
}

export function pop(event: MouseEvent<HTMLElement>) {
  animateIcon(event, [{ scale: 0.8 }, { scale: 1.22, offset: 0.45 }, { scale: 1 }], 320)
}
