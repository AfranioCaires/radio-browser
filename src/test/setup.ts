import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

const isBrowser = typeof window !== 'undefined'

if (isBrowser) {
  // jsdom does not implement the Web Animations API.
  Element.prototype.getAnimations ??= () => []
  Element.prototype.animate ??= () => ({}) as Animation
}

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
})

afterEach(() => {
  cleanup()
  if (isBrowser) localStorage.clear()
  vi.unstubAllGlobals()
})
