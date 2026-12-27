import { useMemo } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'

import { createTranslate } from '../lib/translate'

export function useTranslation() {
  const { locale } = useSettings().settings
  const t = useMemo(() => createTranslate(locale), [locale])

  return { t, locale }
}
