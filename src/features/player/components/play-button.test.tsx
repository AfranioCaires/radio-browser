import { act, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { TestProviders } from '@/test/test-providers'

import { usePlayerStore } from '../stores/player-store'
import { PlayButton } from './play-button'

it('says what pressing it will do', () => {
  render(<PlayButton />, { wrapper: TestProviders })
  expect(screen.getByRole('button', { name: 'Ouvir' })).toBeInTheDocument()

  act(() => usePlayerStore.setState({ status: 'connecting' }))
  expect(screen.getByRole('button', { name: 'Pausar' })).toBeInTheDocument()
})
