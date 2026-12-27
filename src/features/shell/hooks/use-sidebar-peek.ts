import { useState, type FocusEvent, type PointerEvent } from 'react'

export function useSidebarPeek() {
  const [isHovering, setHovering] = useState(false)
  const [hasKeyboardFocus, setKeyboardFocus] = useState(false)

  return {
    isPeeking: isHovering || hasKeyboardFocus,
    edgeProps: {
      onPointerEnter: ({ pointerType }: PointerEvent) => {
        const isSearching = document.activeElement?.matches('[data-search-field]')
        setHovering(pointerType === 'mouse' && !isSearching)
      },
    },
    areaProps: {
      onPointerLeave: () => setHovering(false),
      onFocus: ({ target }: FocusEvent) =>
        setKeyboardFocus(target.matches('aside :focus-visible')),
      onBlur: () => setKeyboardFocus(false),
    },
    stopPeeking: () => {
      setHovering(false)
      setKeyboardFocus(false)
    },
  }
}
