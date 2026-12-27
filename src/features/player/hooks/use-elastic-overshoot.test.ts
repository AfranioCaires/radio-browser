import { act, renderHook } from '@testing-library/react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useElasticOvershoot } from './use-elastic-overshoot'

const TRACK = { left: 100, right: 300, width: 200 }

const send = (type: string, clientX = 0) =>
  act(() => {
    window.dispatchEvent(new PointerEvent(type, { pointerId: 1, clientX }))
  })

function renderOvershoot() {
  const onReachEdge = vi.fn()
  const { result } = renderHook(() => useElasticOvershoot(onReachEdge))
  result.current.trackRef.current = {
    getBoundingClientRect: () => TRACK,
  } as HTMLDivElement
  act(() => result.current.onPointerDown({ pointerId: 1 } as ReactPointerEvent))

  return { result, onReachEdge }
}

describe('useElasticOvershoot', () => {
  it('does not stretch inside the track', () => {
    const { result } = renderOvershoot()
    send('pointermove', 200)

    expect(result.current).toMatchObject({ overshoot: 0, scaleX: 1, scaleY: 1 })
  })

  it('stretches past both ends and resists more the further it goes', () => {
    const { result } = renderOvershoot()
    send('pointermove', 340)
    const near = result.current.overshoot
    send('pointermove', 900)
    const far = result.current.overshoot
    send('pointermove', 20)

    expect(near).toBeGreaterThan(0)
    expect(far).toBeGreaterThan(near)
    expect(far).toBeLessThanOrEqual(26)
    expect(result.current.overshoot).toBeLessThan(0)
    expect(result.current.scaleX).toBeGreaterThan(1)
    expect(result.current.scaleY).toBeLessThan(1)
  })

  it('announces the edge once and springs back on release', () => {
    const { result, onReachEdge } = renderOvershoot()
    send('pointermove', 340)
    send('pointermove', 360)
    expect(onReachEdge).toHaveBeenCalledOnce()

    send('pointerup')
    expect(result.current).toMatchObject({ overshoot: 0, isDragging: false })
  })
})
