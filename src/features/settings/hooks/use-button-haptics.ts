import { useEffect } from 'react'

import { useHaptics } from './use-haptics'

export function useButtonHaptics() {
  const { vibrate } = useHaptics()

  useEffect(() => {
    const onClick = ({ target }: MouseEvent) => {
      if (target instanceof Element && target.closest('button, a, [role="switch"]'))
        vibrate()
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [vibrate])
}
