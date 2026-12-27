import { useEffect, useRef } from 'react'

export function useInfiniteScroll(loadMore: () => void, enabled: boolean) {
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !enabled) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) loadMore()
      },
      { rootMargin: '600px', scrollMargin: '600px' },
    )
    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [loadMore, enabled])

  return sentinelRef
}
