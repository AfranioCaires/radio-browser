import { useCallback, useMemo, useState } from 'react'

import type { Settings } from '../lib/settings'
import { serializeSettings } from '../lib/settings-cookie'
import type { SettingsContextValue } from './settings-context'

export function useSettingsState(initialSettings: Settings): SettingsContextValue {
  const [settings, setSettings] = useState(initialSettings)

  const updateSettings = useCallback(
    (changes: Partial<Settings>) => {
      const next = { ...settings, ...changes }
      document.cookie = serializeSettings(next)
      setSettings(next)
    },
    [settings],
  )

  return useMemo(() => ({ settings, updateSettings }), [settings, updateSettings])
}
