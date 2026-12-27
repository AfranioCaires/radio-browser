import { beforeEach, expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { useHistoryStore } from './history-store'

const getIds = () => useHistoryStore.getState().entries.map(({ station }) => station.id)
const remember = (id: string) =>
  useHistoryStore.getState().remember(createStation({ id }))

beforeEach(() => {
  localStorage.clear()
  useHistoryStore.getState().load()
})

it('keeps each station once, newest first, after a reload', () => {
  for (const id of ['a', 'b', 'a']) remember(id)
  expect(getIds()).toEqual(['a', 'b'])

  useHistoryStore.setState({ entries: [] })
  useHistoryStore.getState().load()
  expect(getIds()).toEqual(['a', 'b'])
})

it('forgets the oldest after one hundred', () => {
  for (let index = 0; index <= 100; index++) remember(String(index))

  expect(getIds()).toHaveLength(100)
  expect(getIds()).not.toContain('0')
})

it('removes one station', () => {
  for (const id of ['a', 'b']) remember(id)
  useHistoryStore.getState().remove('b')

  expect(getIds()).toEqual(['a'])
})
