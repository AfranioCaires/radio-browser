import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { groupByDay } from './group-by-day'

const at = (day: number, hour: number) => new Date(2026, 11, day, hour).getTime()

it('names the days the way people do', () => {
  const entries = [at(27, 9), at(27, 1), at(26, 23), at(23, 12), at(5, 12)].map(
    (playedAt) => ({ station: createStation(), playedAt }),
  )

  const days = groupByDay(entries, at(27, 10), 'pt-BR')

  expect(days.map((day) => [day.label, day.entries.length])).toEqual([
    ['Hoje', 2],
    ['Ontem', 1],
    ['Quarta-feira', 1],
    ['5 de dezembro', 1],
  ])
})
