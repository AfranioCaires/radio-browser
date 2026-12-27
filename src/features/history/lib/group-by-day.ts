import type { Locale } from '@/features/i18n/lib/locales'
import { capitalize } from '@/lib/capitalize'

import type { HistoryEntry } from './history-entry'

const DAY_MS = 24 * 60 * 60_000
const DAYS_WITH_WEEKDAY = 7

export interface HistoryDay {
  label: string
  entries: HistoryEntry[]
}

function startOfDay(time: number) {
  return new Date(time).setHours(0, 0, 0, 0)
}

function getDaysAgo(time: number, now: number) {
  // Rounding absorbs the hour that daylight saving adds or takes.
  return Math.round((startOfDay(now) - startOfDay(time)) / DAY_MS)
}

function getDayLabel(time: number, now: number, locale: Locale) {
  const daysAgo = getDaysAgo(time, now)
  if (daysAgo <= 1) {
    const relative = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
    return capitalize(relative.format(-Math.max(daysAgo, 0), 'day'))
  }
  if (daysAgo < DAYS_WITH_WEEKDAY) {
    return capitalize(new Date(time).toLocaleDateString(locale, { weekday: 'long' }))
  }

  return new Date(time).toLocaleDateString(locale, { day: 'numeric', month: 'long' })
}

export function groupByDay(entries: HistoryEntry[], now: number, locale: Locale) {
  const days: HistoryDay[] = []

  for (const entry of entries) {
    const label = getDayLabel(entry.playedAt, now, locale)
    const lastDay = days.at(-1)
    if (lastDay?.label === label) lastDay.entries.push(entry)
    if (lastDay?.label !== label) days.push({ label, entries: [entry] })
  }

  return days
}
