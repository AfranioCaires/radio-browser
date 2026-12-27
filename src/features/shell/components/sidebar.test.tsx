import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { TestProviders } from '@/test/test-providers'
import { TestRouter } from '@/test/test-router'

import { Sidebar } from './sidebar'

it('peeks from the edge while hidden, without being pinned', async () => {
  const { container } = render(
    <TestProviders settings={{ sidebarOpen: false }}>
      <TestRouter path='/'>
        <Sidebar />
      </TestRouter>
    </TestProviders>,
  )
  await screen.findByRole('button', { name: 'Mostrar barra lateral' })
  const sidebar = container.querySelector('aside')!
  const [area, edge] = [sidebar.parentElement!, sidebar.previousElementSibling!]
  expect(sidebar).toHaveAttribute('inert')

  fireEvent.pointerEnter(edge, { pointerType: 'mouse' })
  expect(sidebar).not.toHaveAttribute('inert')

  fireEvent.pointerLeave(area)
  expect(sidebar).toHaveAttribute('inert')
})
