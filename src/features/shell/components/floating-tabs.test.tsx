import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { TestProviders } from '@/test/test-providers'
import { TestRouter } from '@/test/test-router'

import { FloatingTabs } from './floating-tabs'

it('shows only the current section when collapsed, and expands on click', async () => {
  const onExpand = vi.fn()
  render(
    <TestRouter path='/favorites'>
      <FloatingTabs isCollapsed onExpand={onExpand} onNavigate={vi.fn()} />
    </TestRouter>,
    { wrapper: TestProviders },
  )
  await userEvent.click(await screen.findByRole('button', { name: 'Seções' }))

  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(onExpand).toHaveBeenCalledOnce()
})
