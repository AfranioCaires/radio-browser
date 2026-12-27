import { createFileRoute } from '@tanstack/react-router'

import { FavoritesView } from '@/features/favorites/components/favorites-view'

export const Route = createFileRoute('/favorites')({ component: FavoritesView })
