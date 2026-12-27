import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'

const BUTTON_WIDTH_PX = 76
const DRAG_START_PX = 8
const FULL_SWIPE = 0.6

export function useSwipeToRemove(onRemove: () => void) {
  const [offset, setOffset] = useState(0)
  const [isDragging, setDragging] = useState(false)
  const start = useRef<{ x: number; offset: number }>(null)
  const hasMoved = useRef(false)

  const settle = () => {
    start.current = null
    setDragging(false)
    setOffset((current) => (current < -BUTTON_WIDTH_PX / 2 ? -BUTTON_WIDTH_PX : 0))
  }

  return {
    offset,
    isDragging,
    swipeProps: {
      onPointerDown: ({ pointerType, clientX }: PointerEvent) => {
        hasMoved.current = false
        if (pointerType === 'touch') start.current = { x: clientX, offset }
      },
      onPointerMove: ({ clientX, currentTarget, pointerId }: PointerEvent) => {
        if (!start.current) return

        const distance = clientX - start.current.x
        if (!hasMoved.current && Math.abs(distance) < DRAG_START_PX) return
        if (!hasMoved.current) currentTarget.setPointerCapture(pointerId)

        hasMoved.current = true
        setDragging(true)
        setOffset(Math.min(start.current.offset + distance, 0))
      },
      onPointerUp: ({ currentTarget }: PointerEvent) => {
        if (!start.current) return
        if (-offset > currentTarget.clientWidth * FULL_SWIPE) return onRemove()

        settle()
      },
      // The browser takes over when the finger starts to scroll the page.
      onPointerCancel: settle,
      onClickCapture: (event: MouseEvent) => {
        if (!hasMoved.current && offset === 0) return

        event.preventDefault()
        event.stopPropagation()
        if (!hasMoved.current) setOffset(0)
        hasMoved.current = false
      },
    },
  }
}
