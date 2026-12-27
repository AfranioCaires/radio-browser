import { useEffect, useState } from 'react'

const TOP_PX = 80
const MIN_MOVE_PX = 6

export function useScrolledDown() {
  const [isScrolledDown, setScrolledDown] = useState(false)

  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return

    let lastTop = main.scrollTop
    const onScroll = () => {
      const moved = main.scrollTop - lastTop
      if (Math.abs(moved) < MIN_MOVE_PX) return

      lastTop = main.scrollTop
      setScrolledDown(moved > 0 && lastTop > TOP_PX)
    }

    main.addEventListener('scroll', onScroll, { passive: true })
    return () => main.removeEventListener('scroll', onScroll)
  }, [])

  return { isScrolledDown, expand: () => setScrolledDown(false) }
}
