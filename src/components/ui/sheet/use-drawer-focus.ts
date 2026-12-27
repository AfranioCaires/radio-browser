import { useRef } from 'react'

export function useDrawerFocus() {
  const opener = useRef<Element | null>(null)

  return {
    // Focusing the first field instead of the panel would open the phone keyboard.
    onOpenAutoFocus: ({ currentTarget }: Event) => {
      opener.current = document.activeElement
      if (currentTarget instanceof HTMLElement) currentTarget.focus()
    },
    // Vaul only returns focus to its own trigger, and these drawers open from the outside.
    onCloseAutoFocus: () => {
      if (opener.current instanceof HTMLElement) opener.current.focus()
    },
  }
}
