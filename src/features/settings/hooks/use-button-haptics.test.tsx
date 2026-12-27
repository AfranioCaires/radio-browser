import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { useButtonHaptics } from './use-button-haptics'

const vibrate = vi.fn()

beforeEach(() => {
  vibrate.mockClear()
  Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true })
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  document.body.innerHTML = '<button><i></i></button><p></p>'
})

it('vibrates on buttons only', () => {
  renderHook(useButtonHaptics, { wrapper: TestProviders })
  document.querySelector('p')?.click()
  expect(vibrate).not.toHaveBeenCalled()

  document.querySelector('i')?.click()
  expect(vibrate).toHaveBeenCalledOnce()
})

it('stays still when the setting is off', () => {
  renderHook(useButtonHaptics, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <TestProviders settings={{ haptics: false }}>{children}</TestProviders>
    ),
  })
  document.querySelector('button')?.click()

  expect(vibrate).not.toHaveBeenCalled()
})
