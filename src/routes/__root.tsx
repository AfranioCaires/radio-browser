import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext } from '@tanstack/react-router'

import { createTranslate } from '@/features/i18n/lib/translate'
import { loadSettings } from '@/features/settings/lib/load-settings'
import { createShareMeta } from '@/features/sharing/lib/share-meta'
import { NotFound } from '@/features/shell/components/not-found'
import { RootDocument } from '@/features/shell/components/root-document'
import { getManifestUrl } from '@/features/shell/lib/manifest'
import { getOrigin } from '@/lib/get-origin'

import appCss from '@/styles/app.css?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: () => ({ settings: loadSettings(), origin: getOrigin() }),
  head: ({ match }) => {
    const { settings, origin } = match.context
    const t = createTranslate(settings.locale)

    return {
      meta: [
        { charSet: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        { name: 'apple-mobile-web-app-title', content: 'Radio Browser' },
        ...createShareMeta({
          title: 'Radio Browser',
          description: t('appDescription'),
          url: origin,
          imageUrl: `${origin}/share-home.png`,
        }),
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
        { rel: 'manifest', href: getManifestUrl(settings.theme) },
      ],
    }
  },
  component: Root,
  notFoundComponent: NotFound,
})

function Root() {
  const { queryClient, settings } = Route.useRouteContext()

  return <RootDocument queryClient={queryClient} initialSettings={settings} />
}
