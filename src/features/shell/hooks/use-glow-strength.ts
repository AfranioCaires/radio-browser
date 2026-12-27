import { useSyncExternalStore } from 'react'

const GLOW_HEIGHT_PX = 420
const STEPS = 12

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

function getStrength() {
  const strength = 1 - Math.min(Math.max(window.scrollY, 0) / GLOW_HEIGHT_PX, 1)
  return Math.round(strength * STEPS) / STEPS
}

export function useGlowStrength() {
  return useSyncExternalStore(subscribe, getStrength, () => 1)
}
