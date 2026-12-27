import { useSearch } from '@tanstack/react-router'
import type { FocusEvent, KeyboardEvent } from 'react'

import { useOverlayStore } from '../stores/overlay-store'

export function useExpandableSearch() {
  const { q } = useSearch({ strict: false })
  const isRequested = useOverlayStore((state) => state.isSearchOpen)
  const setSearchOpen = useOverlayStore((state) => state.setSearchOpen)

  return {
    isOpen: isRequested || Boolean(q),
    close: () => setSearchOpen(false),
    onBlur: ({ target }: FocusEvent<HTMLInputElement>) => {
      if (!target.value.trim()) setSearchOpen(false)
    },
    onKeyDown: ({ key, currentTarget }: KeyboardEvent<HTMLInputElement>) => {
      if (key === 'Escape') currentTarget.blur()
    },
  }
}
