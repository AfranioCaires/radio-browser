import { act, renderHook } from '@testing-library/react'
import type { PointerEvent } from 'react'
import { expect, it, vi } from 'vitest'

import { useSwipeToRemove } from './use-swipe-to-remove'

function renderSwipe() {
  const onRemove = vi.fn()
  const onOutcomeChange = vi.fn()
  const { result } = renderHook(() => useSwipeToRemove(onRemove, onOutcomeChange))
  const currentTarget = { clientWidth: 360, setPointerCapture: vi.fn() }
  const createEvent = (clientX: number, pointerType = 'touch') =>
    ({ clientX, pointerType, pointerId: 1, currentTarget }) as unknown as PointerEvent

  const swipe = (distance: number, pointerType?: string) => {
    act(() => result.current.swipeProps.onPointerDown(createEvent(300, pointerType)))
    act(() => result.current.swipeProps.onPointerMove(createEvent(300 + distance)))
    act(() => result.current.swipeProps.onPointerUp())
  }

  return { result, onRemove, onOutcomeChange, swipe }
}

it('shows the button after a short swipe and hides it on the way back', () => {
  const { result, onRemove, swipe } = renderSwipe()

  swipe(-60)
  expect(result.current.offset).toBe(-76)

  swipe(70)
  expect(result.current.offset).toBe(0)
  expect(onRemove).not.toHaveBeenCalled()
})

it('removes at once when swiped to the end', () => {
  const { onRemove, swipe } = renderSwipe()

  swipe(-250)
  expect(onRemove).toHaveBeenCalledOnce()
})

it('ignores the mouse and a drag to the right', () => {
  const { result, swipe } = renderSwipe()

  swipe(-250, 'mouse')
  swipe(100)
  expect(result.current.offset).toBe(0)
})

it('closes an open row with a short pull back', () => {
  const { result, swipe } = renderSwipe()

  swipe(-60)
  swipe(30)
  expect(result.current.offset).toBe(0)
})

it('gives feedback only when the result of letting go changes', () => {
  const { onOutcomeChange, swipe } = renderSwipe()

  swipe(-30)
  expect(onOutcomeChange).not.toHaveBeenCalled()

  swipe(-60)
  expect(onOutcomeChange).toHaveBeenCalledTimes(1)

  swipe(30)
  expect(onOutcomeChange).toHaveBeenCalledTimes(2)
})
