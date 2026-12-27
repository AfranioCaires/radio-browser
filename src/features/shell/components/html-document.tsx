import { HeadContent, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'

import { ThemeColor } from './theme-color'

export function HtmlDocument({ children }: { children: ReactNode }) {
  const { theme, locale } = useSettings().settings

  return (
    <html lang={locale} data-theme={theme}>
      <head>
        <HeadContent />
        <ThemeColor />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
