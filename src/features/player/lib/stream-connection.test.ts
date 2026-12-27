import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { FakeAudio } from '@/test/fake-audio'

import { FADE_IN_MS, FADE_OUT_MS } from './fade-volume'
import { StreamConnection } from './stream-connection'

const URL = 'https://aurora.example/stream'

describe('StreamConnection', () => {
  const onStatus = vi.fn<(status: string) => void>()
  let connection: StreamConnection

  beforeEach(() => {
    vi.useFakeTimers()
    onStatus.mockClear()
    FakeAudio.instances = []
    vi.stubGlobal('Audio', FakeAudio)
    connection = new StreamConnection(onStatus)
  })

  afterEach(() => vi.useRealTimers())

  const start = () => {
    connection.play(URL)
    FakeAudio.latest.emit('playing')
  }

  it('fades in when the station starts', () => {
    connection.setVolume(0.8)
    start()

    expect(FakeAudio.latest.volume).toBe(0)
    vi.advanceTimersByTime(FADE_IN_MS / 2)
    expect(FakeAudio.latest.volume).toBeGreaterThan(0)
    expect(FakeAudio.latest.volume).toBeLessThan(0.8)
    vi.advanceTimersByTime(FADE_IN_MS / 2)
    expect(FakeAudio.latest.volume).toBeCloseTo(0.8)
  })

  it('fades out before it stops', async () => {
    start()
    const audio = FakeAudio.latest
    await vi.advanceTimersByTimeAsync(FADE_IN_MS)
    connection.pause()

    expect(onStatus).toHaveBeenLastCalledWith('paused')
    expect(audio.paused).toBe(false)
    await vi.advanceTimersByTimeAsync(FADE_OUT_MS)
    expect(audio.volume).toBeCloseTo(0)
    expect(audio.paused).toBe(true)
  })

  it('stops at once when fading is off', () => {
    connection.preferences.fadeSound = false
    start()
    connection.pause()

    expect(FakeAudio.latest.paused).toBe(true)
  })

  it('lets the previous station fade out while the next one connects', async () => {
    start()
    await vi.advanceTimersByTimeAsync(FADE_IN_MS)
    const previous = FakeAudio.latest
    connection.play('https://other.example/stream')

    expect(FakeAudio.latest).not.toBe(previous)
    expect(previous.paused).toBe(false)
    await vi.advanceTimersByTimeAsync(FADE_OUT_MS)
    expect(previous.paused).toBe(true)
  })

  it('warns about a slow station and then gives up', () => {
    connection.play(URL)
    vi.advanceTimersByTime(5_000)
    expect(onStatus).toHaveBeenLastCalledWith('slow')

    vi.advanceTimersByTime(10_000)
    expect(onStatus).toHaveBeenLastCalledWith('failed')
  })

  it('fails at once when a station never played', () => {
    connection.play(URL)
    FakeAudio.latest.emit('error')

    expect(onStatus).toHaveBeenLastCalledWith('failed')
  })

  it('reconnects three times after a drop and then fails', () => {
    start()
    for (const delay of [500, 2_000, 5_000]) {
      FakeAudio.latest.emit('error')
      expect(onStatus).toHaveBeenLastCalledWith('reconnecting')
      vi.advanceTimersByTime(delay)
    }
    FakeAudio.latest.emit('error')

    expect(onStatus).toHaveBeenLastCalledWith('failed')
  })

  it('does not reconnect when the setting is off', () => {
    connection.preferences.reconnect = false
    start()
    FakeAudio.latest.emit('error')

    expect(onStatus).toHaveBeenLastCalledWith('failed')
  })
})
