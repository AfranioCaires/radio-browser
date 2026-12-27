import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'

import { detectLocale } from '@/features/i18n/lib/detect-locale'

import { parseSettings, SETTINGS_COOKIE } from './settings-cookie'

function findCookie(header: string | undefined) {
  return header
    ?.split('; ')
    .find((cookie) => cookie.startsWith(`${SETTINGS_COOKIE}=`))
    ?.slice(SETTINGS_COOKIE.length + 1)
}

export const loadSettings = createIsomorphicFn()
  .server(() =>
    parseSettings(findCookie(getRequestHeader('cookie')), {
      locale: detectLocale(getRequestHeader('accept-language')),
    }),
  )
  .client(() =>
    parseSettings(findCookie(document.cookie), {
      locale: detectLocale(navigator.languages.join(',')),
    }),
  )
