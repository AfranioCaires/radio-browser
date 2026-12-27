import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it } from 'vitest'

import { Toaster } from '@/components/ui/toaster'
import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'
import { TestRouter } from '@/test/test-router'

import { useHistoryStore } from '../stores/history-store'
import { HistoryView } from './history-view'

function renderHistory() {
  render(
    <TestProviders>
      <TestRouter path='/history'>
        <HistoryView />
        <Toaster />
      </TestRouter>
    </TestProviders>,
  )
}

const findRow = () => screen.findByRole('button', { name: 'Ouvir Rádio Aurora' })

beforeEach(() => {
  localStorage.clear()
  useHistoryStore.getState().load()
})

it('clears the history and brings it back', async () => {
  useHistoryStore.getState().remember(createStation())
  renderHistory()
  expect(await findRow()).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Hoje' })).toBeVisible()

  await userEvent.click(screen.getByRole('button', { name: 'Limpar' }))
  expect(screen.getByText('Nada por aqui ainda')).toBeVisible()

  await userEvent.click(await screen.findByRole('button', { name: 'Desfazer' }))
  await waitFor(findRow)
  expect(screen.queryByRole('button', { name: 'Desfazer' })).not.toBeInTheDocument()
})
