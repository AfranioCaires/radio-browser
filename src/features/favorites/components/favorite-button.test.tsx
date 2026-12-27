import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { useFavoritesStore } from '../stores/favorites-store'
import { FavoriteButton } from './favorite-button'

it('adds and removes the station', async () => {
  render(<FavoriteButton station={createStation()} />, { wrapper: TestProviders })
  const button = screen.getByRole('button')
  const labelBefore = button.getAttribute('aria-label')

  await userEvent.click(button)
  expect(useFavoritesStore.getState().favorites).toHaveLength(1)
  expect(button).not.toHaveAccessibleName(labelBefore!)

  await userEvent.click(button)
  expect(useFavoritesStore.getState().favorites).toHaveLength(0)
})
