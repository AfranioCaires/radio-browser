import { renderHook } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { usePlayerStore } from '../stores/player-store'
import { useQuality } from './use-quality'

const LIGHT = { bitrate: 64, streamUrl: 'https://aurora.example/light' }
const station = createStation({
  versions: [{ bitrate: 128, streamUrl: createStation().streamUrl }, LIGHT],
})
const play = vi.fn()

beforeEach(() => {
  play.mockClear()
  usePlayerStore.setState({ station, status: 'playing', play })
})

const renderQuality = (target = station) =>
  renderHook(() => useQuality(target), { wrapper: TestProviders }).result.current

it('changes to another version of the station that is playing', () => {
  const { options, choose } = renderQuality()
  expect(options.map(({ detail }) => detail)).toEqual(['128 kbps', '64 kbps'])

  choose('64')
  expect(play).toHaveBeenCalledExactlyOnceWith({ ...station, ...LIGHT })
})

it('does not start a paused station', () => {
  usePlayerStore.setState({ status: 'paused' })
  renderQuality().choose('64')

  expect(play).not.toHaveBeenCalled()
  expect(usePlayerStore.getState().station).toMatchObject(LIGHT)
})

it('has nothing to choose when there is one version', () => {
  expect(renderQuality(createStation()).hasChoice).toBe(false)
})
