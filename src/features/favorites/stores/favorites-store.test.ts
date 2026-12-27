import { beforeEach, describe, expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { useFavoritesStore } from './favorites-store'

const store = () => useFavoritesStore.getState()
const changes = { name: 'Minha rádio', streamUrl: 'https://new.example/', homepage: '' }

describe('favorites store', () => {
  beforeEach(() => {
    localStorage.clear()
    store().load()
  })

  it('adds, saves and removes a station', () => {
    const station = createStation()
    store().toggle(station)
    store().load()
    expect(store().favorites).toEqual([station])

    store().toggle(station)
    store().load()
    expect(store().favorites).toEqual([])
  })

  it('restores the first version even after several edits', () => {
    const station = createStation()
    store().toggle(station)
    store().edit(station.id, changes)
    store().edit(station.id, { ...changes, name: 'Outro nome' })
    expect(store().favorites[0]).toMatchObject({ name: 'Outro nome' })

    store().restore(station.id)
    expect(store().favorites).toEqual([station])
  })

  it('does not replace existing favorites when importing', () => {
    store().toggle(createStation({ name: 'Minha' }))
    store().merge([createStation({ name: 'Importada' }), createStation({ id: 'new' })])

    expect(store().favorites.map(({ name }) => name)).toEqual(['Minha', 'Rádio Aurora'])
  })

  it('brings favorites from the previous version of the app', () => {
    localStorage.setItem(
      '@radio-app:favorites',
      JSON.stringify([
        {
          stationuuid: 'old',
          name: ' Rádio   Antiga ',
          url: 'http://old.example/',
          url_resolved: 'https://old.example/live',
          tags: 'rock,pop',
          countrycode: 'BR',
        },
      ]),
    )
    store().load()

    expect(store().favorites).toMatchObject([
      {
        id: 'old',
        name: 'Rádio Antiga',
        streamUrl: 'https://old.example/live',
        tags: ['rock', 'pop'],
      },
    ])
  })

  it('starts empty when the saved data is damaged', () => {
    localStorage.setItem('radio-browser:favorites', '{oops')
    store().load()

    expect(store()).toMatchObject({ favorites: [], isReady: true })
  })
})
