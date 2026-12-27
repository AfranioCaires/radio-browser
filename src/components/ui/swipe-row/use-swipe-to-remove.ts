import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'

const BUTTON_WIDTH_PX = 76
const DRAG_START_PX = 8
const OPEN_AFTER_PX = BUTTON_WIDTH_PX / 2
// An open row closes on a short pull: going back must take less effort than opening.
const CLOSE_AFTER_PX = 16
const FULL_SWIPE = 0.6

interface SwipeStart {
  x: number
  offset: number
}

type SwipeOutcome = 'close' | 'open' | 'remove'

function getOutcome(offset: number, start: SwipeStart, width: number): SwipeOutcome {
  if (-offset > width * FULL_SWIPE) return 'remove'

  const threshold = start.offset < 0 ? BUTTON_WIDTH_PX - CLOSE_AFTER_PX : OPEN_AFTER_PX
  return -offset > threshold ? 'open' : 'close'
}

export function useSwipeToRemove(onRemove: () => void, onOutcomeChange: () => void) {
  const [offset, setOffset] = useState(0)
  const [isDragging, setDragging] = useState(false)
  const start = useRef<SwipeStart>(null)
  const outcome = useRef<SwipeOutcome>('close')
  const hasMoved = useRef(false)

  const settle = () => {
    if (!start.current) return

    start.current = null
    setDragging(false)
    setOffset(outcome.current === 'close' ? 0 : -BUTTON_WIDTH_PX)
  }

  return {
    offset,
    reveal: Math.min(-offset / BUTTON_WIDTH_PX, 1),
    isDragging,
    swipeProps: {
      onPointerDown: ({ pointerType, clientX }: PointerEvent) => {
        hasMoved.current = false
        if (pointerType !== 'touch') return

        start.current = { x: clientX, offset }
        outcome.current = offset < 0 ? 'open' : 'close'
      },
      onPointerMove: ({ clientX, currentTarget, pointerId }: PointerEvent) => {
        if (!start.current) return

        const distance = clientX - start.current.x
        if (!hasMoved.current && Math.abs(distance) < DRAG_START_PX) return
        if (!hasMoved.current) {
          currentTarget.setPointerCapture(pointerId)
          hasMoved.current = true
          setDragging(true)
          // Counting from here keeps the row from jumping by the distance already travelled.
          start.current.x += Math.sign(distance) * DRAG_START_PX
        }

        const next = Math.min(start.current.offset + clientX - start.current.x, 0)
        const nextOutcome = getOutcome(next, start.current, currentTarget.clientWidth)
        if (nextOutcome !== outcome.current) onOutcomeChange()

        outcome.current = nextOutcome
        setOffset(next)
      },
      onPointerUp: () => {
        if (start.current && outcome.current === 'remove') return onRemove()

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
