import { useEffect, useEffectEvent } from 'react'

import { useFavoritesStore } from '@/features/favorites/stores/favorites-store'
import { usePlayerStore } from '@/features/player/stores/player-store'

import { useOverlayStore } from '../stores/overlay-store'

interface ShortcutActions {
  focusSearch: () => void
  toggleSidebar: () => void
  openSong: () => void
}

function runGlobalShortcut(key: string, actions: ShortcutActions) {
  const { openSheet } = useOverlayStore.getState()
  const shortcuts: Record<string, () => void> = {
    '/': actions.focusSearch,
    '[': actions.toggleSidebar,
    ',': () => openSheet({ type: 'settings' }),
    '?': () => openSheet({ type: 'shortcuts' }),
  }

  shortcuts[key]?.()
  return key in shortcuts
}

function runStationShortcut(key: string, actions: ShortcutActions) {
  const { station, toggle, step } = usePlayerStore.getState()
  if (!station) return false

  const { openSheet } = useOverlayStore.getState()
  const shortcuts: Record<string, () => void> = {
    ' ': toggle,
    ArrowLeft: () => step(-1),
    ArrowRight: () => step(1),
    f: () => useFavoritesStore.getState().toggle(station),
    c: () => openSheet({ type: 'share', station }),
    m: actions.openSong,
  }

  shortcuts[key]?.()
  return key in shortcuts
}

function shouldIgnore(event: KeyboardEvent) {
  const target = event.target as HTMLElement
  const hasModifier = event.ctrlKey || event.metaKey || event.altKey
  const isTyping = target.matches(
    'input, [role="listbox"] *, [role="menu"], [role="menu"] *, [role="dialog"] [role="slider"]',
  )
  const activatesControl = event.key === ' ' && target.matches(':focus-visible')

  return hasModifier || isTyping || activatesControl || event.repeat
}

export function useKeyboardShortcuts(actions: ShortcutActions) {
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (shouldIgnore(event) || useOverlayStore.getState().isSheetOpen) return

    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    if (runGlobalShortcut(key, actions) || runStationShortcut(key, actions)) {
      event.preventDefault()
    }
  })

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event)

    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
}
