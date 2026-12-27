import { useRouter } from '@tanstack/react-router'
import { useEffect, useEffectEvent } from 'react'

interface LaunchQueue {
  setConsumer: (consumer: (launch: { targetURL?: string }) => void) => void
}

const SEARCH_HASH = '#search'

export function useAppLaunch(focusSearch: () => void) {
  const router = useRouter()

  const open = useEffectEvent(async (address: string) => {
    const { pathname, search, hash } = new URL(address)
    const target = pathname + search
    if (target !== window.location.pathname + window.location.search)
      await router.navigate({ href: target })
    if (hash !== SEARCH_HASH) return

    await router.navigate({ href: target, replace: true })
    focusSearch()
  })

  useEffect(() => {
    if (window.location.hash === SEARCH_HASH) void open(window.location.href)

    // The installed app stays open and gets the address here, so the radio does not stop.
    const { launchQueue } = window as { launchQueue?: LaunchQueue }
    launchQueue?.setConsumer(({ targetURL }) => {
      if (targetURL) void open(targetURL)
    })
  }, [])
}
