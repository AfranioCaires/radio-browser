import type { ReactNode } from 'react'

import { SettingsContext } from '../hooks/settings-context'
import { useSettingsState } from '../hooks/use-settings-state'
import type { Settings } from '../lib/settings'

interface SettingsProviderProps {
  initialSettings: Settings
  children: ReactNode
}

export function SettingsProvider({ initialSettings, children }: SettingsProviderProps) {
  const value = useSettingsState(initialSettings)

  return <SettingsContext value={value}>{children}</SettingsContext>
}
