import { renderHook } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { usePlayerStore } from '@/features/player/stores/player-store'
import { createStation } from '@/test/create-station'

import { useOverlayStore } from '../stores/overlay-store'
import { useKeyboardShortcuts } from './use-keyboard-shortcuts'

describe('useKeyboardShortcuts', () => {
  const [toggle, step] = [vi.fn(), vi.fn()]
  const actions = { focusSearch: vi.fn(), toggleSidebar: vi.fn(), openSong: vi.fn() }

  beforeEach(() => {
    vi.clearAllMocks()
    document.body.innerHTML = '<input />'
    usePlayerStore.setState({ station: createStation(), toggle, step })
    useOverlayStore.setState({ sheet: null, isSheetOpen: false })
    renderHook(() => useKeyboardShortcuts(actions))
  })

  it('controls the player', async () => {
    await userEvent.keyboard(' {ArrowLeft}{ArrowRight}')

    expect(toggle).toHaveBeenCalledOnce()
    expect(step.mock.calls).toEqual([[-1], [1]])
  })

  it('hides the sidebar, searches and asks for the song', async () => {
    await userEvent.keyboard('[[/m')

    expect(actions.toggleSidebar).toHaveBeenCalledOnce()
    expect(actions.focusSearch).toHaveBeenCalledOnce()
    expect(actions.openSong).toHaveBeenCalledOnce()
  })

  it('opens the sharing sheet of the current station', async () => {
    await userEvent.keyboard('c')

    expect(useOverlayStore.getState()).toMatchObject({
      isSheetOpen: true,
      sheet: { type: 'share', station: { id: 'aurora' } },
    })
  })

  it('stays out of the way while someone is typing or a sheet is open', async () => {
    await userEvent.type(document.querySelector('input')!, 'c m')
    expect(useOverlayStore.getState().isSheetOpen).toBe(false)
    expect(toggle).not.toHaveBeenCalled()

    document.querySelector('input')?.blur()
    useOverlayStore.setState({ isSheetOpen: true })
    await userEvent.keyboard(' ')
    expect(toggle).not.toHaveBeenCalled()
  })

  it('leaves the arrows to an open menu', async () => {
    document.body.innerHTML = '<div role="menu"><button role="menuitem"></button></div>'
    document.querySelector('button')?.focus()
    await userEvent.keyboard('{ArrowRight}c')

    expect(step).not.toHaveBeenCalled()
    expect(useOverlayStore.getState().isSheetOpen).toBe(false)
  })

  it('leaves browser shortcuts alone', async () => {
    await userEvent.keyboard('{Control>}c{/Control}')
    expect(useOverlayStore.getState().isSheetOpen).toBe(false)
  })
})
