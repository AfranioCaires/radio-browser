import { createFileRoute } from '@tanstack/react-router'

import { settingsSchema } from '@/features/settings/lib/settings'
import { createManifest } from '@/features/shell/lib/manifest'

export const Route = createFileRoute('/manifest.webmanifest')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const { theme } = settingsSchema.parse({
          theme: new URL(request.url).searchParams.get('theme'),
        })

        return Response.json(createManifest(theme), {
          headers: { 'Content-Type': 'application/manifest+json' },
        })
      },
    },
  },
})
