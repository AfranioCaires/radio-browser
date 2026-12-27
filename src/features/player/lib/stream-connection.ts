import { canSetVolume } from './can-set-volume'
import { FADE_IN_MS, FADE_OUT_MS, fadeVolume } from './fade-volume'

export type ConnectionStatus =
  | 'paused'
  | 'connecting'
  | 'slow'
  | 'playing'
  | 'reconnecting'
  | 'failed'

export interface StreamPreferences {
  fadeSound: boolean
  reconnect: boolean
}

const SLOW_AFTER_MS = 5_000
const GIVE_UP_AFTER_MS = 15_000
const RECONNECT_DELAYS_MS = [500, 2_000, 5_000]

export class StreamConnection {
  preferences: StreamPreferences = { fadeSound: true, reconnect: true }

  #audio: HTMLAudioElement | null = null
  #volume = 1
  #url = ''
  #attempts = 0
  #hasPlayed = false
  #cancelFade = () => {}
  #timers: ReturnType<typeof setTimeout>[] = []
  #onStatus: (status: ConnectionStatus) => void

  constructor(onStatus: (status: ConnectionStatus) => void) {
    this.#onStatus = onStatus
  }

  play(url: string) {
    this.#release()
    this.#url = url
    this.#attempts = 0
    this.#hasPlayed = false
    this.#audio = this.#createAudio()
    this.#connect('connecting')
  }

  pause() {
    this.#release()
    this.#onStatus('paused')
  }

  setVolume(volume: number) {
    this.#cancelFade()
    this.#volume = volume
    if (this.#audio) this.#audio.volume = volume
  }

  #createAudio() {
    const audio = new Audio()
    const whenCurrent = (handler: () => void) => () => {
      if (this.#audio === audio) handler()
    }

    audio.addEventListener('playing', whenCurrent(this.#handlePlaying))
    audio.addEventListener('waiting', whenCurrent(this.#handleWaiting))
    audio.addEventListener('error', whenCurrent(this.#handleDrop))
    audio.addEventListener('ended', whenCurrent(this.#handleDrop))
    // The system can pause the audio by itself, as when a phone call arrives.
    audio.addEventListener(
      'pause',
      whenCurrent(() => {
        if (!audio.ended && !audio.error) this.pause()
      }),
    )

    return audio
  }

  #connect(status: ConnectionStatus) {
    const audio = this.#audio
    if (!audio) return

    this.#onStatus(status)
    this.#watchConnection()
    audio.volume = this.preferences.fadeSound ? 0 : this.#volume
    audio.src = this.#url
    audio.play().catch((error: DOMException) => {
      if (this.#audio === audio && error.name === 'NotAllowedError') this.pause()
    })
  }

  #watchConnection() {
    this.#clearTimers()
    this.#timers = [
      setTimeout(() => this.#onStatus('slow'), SLOW_AFTER_MS),
      setTimeout(this.#handleDrop, GIVE_UP_AFTER_MS),
    ]
  }

  #handlePlaying = () => {
    this.#clearTimers()
    this.#attempts = 0
    this.#hasPlayed = true
    this.#onStatus('playing')
    if (!this.#audio || !this.preferences.fadeSound) return

    this.#cancelFade()
    this.#cancelFade = fadeVolume(this.#audio, this.#volume, FADE_IN_MS).cancel
  }

  #handleWaiting = () => {
    if (!this.#hasPlayed) return

    this.#onStatus('reconnecting')
    this.#watchConnection()
  }

  #handleDrop = () => {
    const delay = RECONNECT_DELAYS_MS[this.#attempts]
    if (!this.#hasPlayed || !this.preferences.reconnect || delay === undefined) {
      return this.#fail()
    }

    this.#attempts += 1
    this.#clearTimers()
    this.#onStatus('reconnecting')
    this.#timers = [setTimeout(() => this.#connect('reconnecting'), delay)]
  }

  #fail() {
    this.#release()
    this.#onStatus('failed')
  }

  #release() {
    const audio = this.#audio
    this.#audio = null
    this.#clearTimers()
    this.#cancelFade()
    if (!audio) return

    const stop = () => {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    if (!this.preferences.fadeSound || audio.paused || !canSetVolume()) return stop()

    void fadeVolume(audio, 0, FADE_OUT_MS).done.then(stop)
  }

  #clearTimers() {
    this.#timers.forEach(clearTimeout)
    this.#timers = []
  }
}
