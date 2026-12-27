import { useEffect } from 'react'

import type { MessageKey } from '@/features/i18n/messages/pt-br'

import { useLocationStore, type LocationStatus } from '../stores/location-store'

interface NoticeMessages {
  title: MessageKey
  body: MessageKey
  action: MessageKey
}

const ASK: NoticeMessages = {
  title: 'nearbyTitle',
  body: 'nearbyBody',
  action: 'useMyLocation',
}

const MESSAGES: Record<LocationStatus, NoticeMessages> = {
  idle: ASK,
  asking: ASK,
  denied: {
    title: 'locationDeniedTitle',
    body: 'locationDeniedBody',
    action: 'tryAgain',
  },
  failed: {
    title: 'locationFailedTitle',
    body: 'locationFailedBody',
    action: 'tryAgain',
  },
}

export function useNearbyNotice() {
  const { status, request } = useLocationStore()

  // A saved link opens without a tap, so it only goes on if the person already said yes.
  useEffect(() => {
    navigator.permissions?.query({ name: 'geolocation' }).then(
      ({ state }) => {
        if (state === 'granted' && useLocationStore.getState().status === 'idle')
          request()
      },
      () => {},
    )
  }, [request])

  return { messages: MESSAGES[status], isAsking: status === 'asking', request }
}
