import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/version')({
  server: {
    handlers: {
      GET: () =>
        new Response(import.meta.env.VITE_BUILD_ID, {
          headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' },
        }),
    },
  },
})
