import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'

import { TestProviders } from '@/test/test-providers'
import { TestRouter } from '@/test/test-router'

import { useOverlayStore } from '../stores/overlay-store'
import { SidebarToggle } from './sidebar-toggle'

function renderToggle(sidebarOpen: boolean) {
  render(
    <TestProviders settings={{ sidebarOpen }}>
      <TestRouter path='/'>
        <SidebarToggle isOverSidebar={sidebarOpen} onToggle={vi.fn()} />
      </TestRouter>
    </TestProviders>,
  )
}

beforeEach(() => useOverlayStore.setState({ isSearchOpen: false }))

it('hides the sidebar and remembers it', async () => {
  renderToggle(true)
  await userEvent.click(
    await screen.findByRole('button', { name: 'Esconder barra lateral' }),
  )

  expect(
    screen.getByRole('button', { name: 'Mostrar barra lateral' }),
  ).toBeInTheDocument()
  expect(decodeURIComponent(document.cookie)).toContain('"sidebarOpen":false')
})

it('searches in place, leaving the sidebar hidden', async () => {
  renderToggle(false)
  await userEvent.click(await screen.findByRole('button', { name: 'Buscar rádio' }))

  expect(screen.getByRole('searchbox', { name: 'Buscar rádio' })).toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: 'Mostrar barra lateral' }),
  ).toBeInTheDocument()
})

it('closes the empty field with Escape', async () => {
  renderToggle(false)
  await userEvent.click(await screen.findByRole('button', { name: 'Buscar rádio' }))
  await userEvent.type(screen.getByRole('searchbox'), '{Escape}')

  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
})
