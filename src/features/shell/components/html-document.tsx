import { HeadContent, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'

const LIGHT_BACKGROUND = '#ffffff'
const DARK_BACKGROUND = '#0a0a0a'

export function HtmlDocument({ children }: { children: ReactNode }) {
  const { theme, locale } = useSettings().settings

  return (
    <html lang={locale} data-theme={theme}>
      <head>
        <HeadContent />
        <meta
          name='theme-color'
          media='(prefers-color-scheme: light)'
          content={theme === 'dark' ? DARK_BACKGROUND : LIGHT_BACKGROUND}
        />
        <meta
          name='theme-color'
          media='(prefers-color-scheme: dark)'
          content={theme === 'light' ? LIGHT_BACKGROUND : DARK_BACKGROUND}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
