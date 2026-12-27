import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { AppearanceSettings } from './appearance-settings'

it('changes and saves the theme', async () => {
  render(<AppearanceSettings />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('radio', { name: 'Claro' }))

  expect(screen.getByRole('radio', { name: 'Claro' })).toBeChecked()
  expect(decodeURIComponent(document.cookie)).toContain('"theme":"light"')
})

it('changes and saves the navigation and the player placement', async () => {
  render(<AppearanceSettings />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('radio', { name: 'Flutuante' }))
  await userEvent.click(screen.getByRole('radio', { name: 'Ao lado' }))

  expect(decodeURIComponent(document.cookie)).toContain(
    '"navigation":"floating","playerPlacement":"side"',
  )
})

it('turns the station colour off', async () => {
  render(<AppearanceSettings />, { wrapper: TestProviders })
  await userEvent.click(screen.getByRole('switch', { name: /Fundo com a cor/ }))

  expect(decodeURIComponent(document.cookie)).toContain('"stationColor":false')
})
