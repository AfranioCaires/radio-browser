import { useSyncExternalStore } from 'react'

interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>
}

let installPrompt: InstallPromptEvent | null = null
const listeners = new Set<() => void>()

function setInstallPrompt(event: InstallPromptEvent | null) {
  installPrompt = event
  listeners.forEach((notify) => notify())
}

// The browser announces this once, usually long before the settings are opened.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    setInstallPrompt(event as InstallPromptEvent)
  })
  window.addEventListener('appinstalled', () => setInstallPrompt(null))
}

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export function useInstallPrompt() {
  const prompt = useSyncExternalStore(
    subscribe,
    () => installPrompt,
    () => null,
  )

  return {
    canInstall: prompt !== null,
    install: async () => {
      await prompt?.prompt()
      setInstallPrompt(null)
    },
  }
}
