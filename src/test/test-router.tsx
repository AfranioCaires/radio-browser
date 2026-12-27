import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'

interface TestRouterProps {
  path: string
  children: ReactNode
}

export function TestRouter({ path, children }: TestRouterProps) {
  const [router] = useState(() => {
    const content = () => children

    return createRouter({
      routeTree: createRootRoute({ component: content, notFoundComponent: () => null }),
      history: createMemoryHistory({ initialEntries: [path] }),
    })
  })

  return <RouterProvider router={router as never} />
}
