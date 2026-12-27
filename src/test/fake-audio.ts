export class FakeAudio extends EventTarget {
  static instances: FakeAudio[] = []

  static get latest() {
    return FakeAudio.instances.at(-1)!
  }

  src = ''
  volume = 1
  paused = true
  ended = false
  error = null

  constructor() {
    super()
    FakeAudio.instances.push(this)
  }

  play() {
    this.paused = false
    return Promise.resolve()
  }

  pause() {
    this.paused = true
  }

  load() {}

  removeAttribute() {
    this.src = ''
  }

  emit(type: string) {
    this.dispatchEvent(new Event(type))
  }
}
