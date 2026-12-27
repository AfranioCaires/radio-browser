import { useEffect, useEffectEvent } from 'react'

export function useBackButton(isActive: boolean, onBack: () => void) {
  const handleBack = useEffectEvent(onBack)

  useEffect(() => {
    // With a keyboard, the same browser feature answers to Esc, which each window already handles.
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (!isActive || !isTouch || !('CloseWatcher' in window)) return

    const watcher = new CloseWatcher()
    watcher.addEventListener('close', () => handleBack())
    return () => watcher.destroy()
  }, [isActive])
}
