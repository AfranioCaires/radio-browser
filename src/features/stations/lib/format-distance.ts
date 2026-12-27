import type { Locale } from '@/features/i18n/lib/locales'

export function formatDistance(kilometers: number, locale: Locale) {
  return Math.max(1, Math.round(kilometers)).toLocaleString(locale, {
    style: 'unit',
    unit: 'kilometer',
  })
}
