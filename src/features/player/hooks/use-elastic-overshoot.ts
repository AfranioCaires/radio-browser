import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'

import { useMediaQuery } from '@/hooks/use-media-query'

const RESISTANCE = 70
const MAX_OVERSHOOT_PX = 26
const MAX_OVERSHOOT_RATIO = 0.14
const MAX_SQUASH = 0.22
const AT_REST = { overshoot: 0, scaleX: 1, scaleY: 1 }

export function useElasticOvershoot(onReachEdge: () => void) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stopTracking = useRef(() => {})
  const [stretch, setStretch] = useState(AT_REST)
  const [isDragging, setIsDragging] = useState(false)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => () => stopTracking.current(), [])

  const onPointerDown = useCallback(
    ({ pointerId }: PointerEvent) => {
      const bounds = trackRef.current?.getBoundingClientRect()
      if (!bounds) return

      const limit = Math.min(MAX_OVERSHOOT_PX, bounds.width * MAX_OVERSHOOT_RATIO)
      let edge = 0

      const follow = (event: globalThis.PointerEvent) => {
        if (event.pointerId !== pointerId) return

        const distance =
          Math.max(0, event.clientX - bounds.right) +
          Math.min(0, event.clientX - bounds.left)
        const side = Math.sign(distance)
        if (side !== 0 && side !== edge) onReachEdge()
        edge = side
        if (reducedMotion) return

        const progress = 1 - Math.exp(-Math.abs(distance) / RESISTANCE)
        setStretch({
          overshoot: side * limit * progress,
          scaleX: 1 + (limit * progress) / bounds.width,
          scaleY: 1 - MAX_SQUASH * progress,
        })
      }

      const release = (event: globalThis.PointerEvent) => {
        if (event.pointerId !== pointerId) return

        stopTracking.current()
        setIsDragging(false)
        setStretch(AT_REST)
      }

      stopTracking.current()
      stopTracking.current = () => {
        window.removeEventListener('pointermove', follow)
        window.removeEventListener('pointerup', release)
        window.removeEventListener('pointercancel', release)
      }
      window.addEventListener('pointermove', follow)
      window.addEventListener('pointerup', release)
      window.addEventListener('pointercancel', release)
      setIsDragging(true)
    },
    [onReachEdge, reducedMotion],
  )

  return { trackRef, ...stretch, isDragging, onPointerDown }
}
