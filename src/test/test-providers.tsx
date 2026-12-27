import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'

import { SettingsProvider } from '@/features/settings/components/settings-provider'
import { settingsSchema, type Settings } from '@/features/settings/lib/settings'

interface TestProvidersProps {
  settings?: Partial<Settings>
  children: ReactNode
}

export function TestProviders({ settings, children }: TestProvidersProps) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false } } }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider initialSettings={settingsSchema.parse({ ...settings })}>
        {children}
      </SettingsProvider>
    </QueryClientProvider>
  )
}
