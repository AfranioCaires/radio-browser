import { renderHook } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { useBackButton } from './use-back-button'

class FakeCloseWatcher extends EventTarget {
  static open = new Set<FakeCloseWatcher>()

  constructor() {
    super()
    FakeCloseWatcher.open.add(this)
  }

  destroy() {
    FakeCloseWatcher.open.delete(this)
  }
}

function setPointer(isTouch: boolean) {
  vi.stubGlobal('CloseWatcher', FakeCloseWatcher)
  vi.stubGlobal('matchMedia', () => ({ matches: isTouch }))
}

afterEach(() => vi.unstubAllGlobals())

it('answers to the back button only while active', () => {
  setPointer(true)
  const onBack = vi.fn()
  const { rerender } = renderHook(({ isActive }) => useBackButton(isActive, onBack), {
    initialProps: { isActive: false },
  })
  expect(FakeCloseWatcher.open.size).toBe(0)

  rerender({ isActive: true })
  for (const watcher of FakeCloseWatcher.open) watcher.dispatchEvent(new Event('close'))
  expect(onBack).toHaveBeenCalledOnce()

  rerender({ isActive: false })
  expect(FakeCloseWatcher.open.size).toBe(0)
})

it('leaves Esc alone when there is a mouse', () => {
  setPointer(false)
  renderHook(() => useBackButton(true, vi.fn()))

  expect(FakeCloseWatcher.open.size).toBe(0)
})
