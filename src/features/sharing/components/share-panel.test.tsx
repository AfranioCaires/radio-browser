import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { SharePanel } from './share-panel'

it('copies a link that opens the station', async () => {
  const user = userEvent.setup()
  render(<SharePanel station={createStation()} />, { wrapper: TestProviders })
  await user.click(screen.getByRole('button', { name: 'Copiar link' }))

  expect(await navigator.clipboard.readText()).toBe(`${window.location.origin}/r/aurora`)
  expect(await screen.findByRole('button', { name: 'Copiado' })).toBeInTheDocument()
})

it('puts the station and the link in the WhatsApp message', () => {
  render(<SharePanel station={createStation()} />, { wrapper: TestProviders })
  const href = screen.getByRole('button', { name: 'WhatsApp' }).getAttribute('href')
  const message = new URL(href!).searchParams.get('text')

  expect(message).toContain('Rádio Aurora')
  expect(message).toContain('/r/aurora')
})
