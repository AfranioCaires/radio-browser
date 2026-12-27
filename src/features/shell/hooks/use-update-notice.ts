import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { toastAction } from '@/lib/toast'

const CHECK_INTERVAL_MS = 15 * 60_000

export function useUpdateNotice() {
  const { t } = useTranslation()
  const { data: latest } = useQuery({
    queryKey: ['version'],
    queryFn: async ({ signal }) => {
      const response = await fetch('/version', { signal, cache: 'no-store' })
      if (!response.ok) throw new Error(`The version answered ${response.status}`)

      return response.text()
    },
    enabled: import.meta.env.PROD,
    staleTime: CHECK_INTERVAL_MS,
    refetchOnWindowFocus: true,
  })
  const isOutdated = latest !== undefined && latest !== import.meta.env.VITE_BUILD_ID

  useEffect(() => {
    if (isOutdated)
      toastAction(t('newVersion'), t('update'), () => window.location.reload())
  }, [isOutdated, t])
}
