import { act, renderHook } from '@testing-library/react'
import { expect, it } from 'vitest'

import { useScrolledDown } from './use-scrolled-down'

it('follows the direction of the scroll', () => {
  document.body.innerHTML = '<main></main>'
  const main = document.querySelector('main')!
  const { result } = renderHook(useScrolledDown)
  const scrollTo = (top: number) =>
    act(() => {
      main.scrollTop = top
      main.dispatchEvent(new Event('scroll'))
    })

  scrollTo(60)
  expect(result.current.isScrolledDown).toBe(false)

  scrollTo(300)
  expect(result.current.isScrolledDown).toBe(true)

  scrollTo(297)
  expect(result.current.isScrolledDown).toBe(true)

  scrollTo(240)
  expect(result.current.isScrolledDown).toBe(false)
})
