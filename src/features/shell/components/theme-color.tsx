import { useThemeColor } from '../hooks/use-theme-color'

export function ThemeColor() {
  const { light, dark } = useThemeColor()

  return (
    <>
      <meta name='theme-color' media='(prefers-color-scheme: light)' content={light} />
      <meta name='theme-color' media='(prefers-color-scheme: dark)' content={dark} />
    </>
  )
}
