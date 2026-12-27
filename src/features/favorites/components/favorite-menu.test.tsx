import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it } from 'vitest'

import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { useFavoritesStore } from '../stores/favorites-store'
import { FavoriteMenu } from './favorite-menu'

const station = createStation()

const choose = async (item: string) => {
  render(<FavoriteMenu station={station} />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('button', { name: 'Mais opções: Rádio Aurora' }))
  await userEvent.click(await screen.findByRole('menuitem', { name: item }))
}

beforeEach(() => {
  useOverlayStore.setState({ sheet: null, isSheetOpen: false })
  useFavoritesStore.setState({ favorites: [station], isReady: true })
})

it.each([
  ['Compartilhar', 'share'],
  ['Editar rádio', 'edit'],
])('opens the sheet of "%s"', async (item, type) => {
  await choose(item)

  expect(useOverlayStore.getState()).toMatchObject({
    isSheetOpen: true,
    sheet: { type, station },
  })
})

it('takes the station out of the favourites', async () => {
  await choose('Tirar das favoritas')

  expect(useFavoritesStore.getState().favorites).toEqual([])
})
