import { createFileRoute } from '@tanstack/react-router'

import { HistoryView } from '@/features/history/components/history-view'
import { historySearchSchema } from '@/features/history/lib/history-search'

export const Route = createFileRoute('/history')({
  validateSearch: historySearchSchema,
  component: HistoryView,
})
