import { useNavigate, useSearch } from '@tanstack/react-router'

import type { HistoryList } from '../lib/history-search'

export function useHistoryList() {
  const navigate = useNavigate()
  const { show = 'stations' } = useSearch({ strict: false })

  return {
    list: show,
    showList: (list: HistoryList) =>
      navigate({
        to: '/history',
        search: { show: list === 'stations' ? undefined : list },
        replace: true,
      }),
  }
}
