import { QueryClientProvider, type QueryClient } from '@tanstack/react-query'
import { Outlet } from '@tanstack/react-router'

import { SettingsProvider } from '@/features/settings/components/settings-provider'
import type { Settings } from '@/features/settings/lib/settings'

import { AppShell } from './app-shell'
import { HtmlDocument } from './html-document'

interface RootDocumentProps {
  queryClient: QueryClient
  initialSettings: Settings
}

export function RootDocument({ queryClient, initialSettings }: RootDocumentProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider initialSettings={initialSettings}>
        <HtmlDocument>
          <AppShell>
            <Outlet />
          </AppShell>
        </HtmlDocument>
      </SettingsProvider>
    </QueryClientProvider>
  )
}
