import { useEffect, useRef, useState } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'
import { toast } from '@/lib/toast'

const COPIED_FEEDBACK_MS = 2_000

export function useShareStation(station: Station) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const [isCopied, setIsCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const url = `${window.location.origin}/r/${station.id}`
  const text = t('shareText', { name })

  return {
    url,
    isCopied,
    previewUrl: `/og/${station.id}`,
    whatsAppUrl: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    emailUrl: `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`,
    canShareNatively: 'share' in navigator,
    copy: async () => {
      try {
        await navigator.clipboard.writeText(url)
      } catch {
        return toast(t('copyFailed'))
      }

      setIsCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS)
    },
    shareNatively: async () => {
      try {
        await navigator.share({ title: name, text, url })
      } catch {
        // Closing the system share sheet also rejects, and that is not a failure.
      }
    },
  }
}
