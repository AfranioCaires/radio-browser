import { createFileRoute } from '@tanstack/react-router'

import { DiscoverView } from '@/features/discover/components/discover-view'
import { discoverSearchSchema } from '@/features/discover/lib/discover-search'

export const Route = createFileRoute('/')({
  validateSearch: discoverSearchSchema,
  component: DiscoverView,
})
