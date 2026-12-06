/**
 * Interface sounds, synthesised with the Web Audio API, plus a background music loop
 * (`public/audio/background.mp3`, a one-minute excerpt whose end crossfades into its start).
 * Off by default; the visitor turns both on with the navbar's speaker button
 * (remembered in localStorage). Any clickable element plays "tap" unless it,
 * or an ancestor, names another sound in `data-sound` ("none" for silence);
 * carousels moved by drag or keyboard call `play('swipe')` themselves.
 */
export type SoundName = 'tap' | 'swipe' | 'flip' | 'open' | 'close' | 'toggle' | 'success'

const KEY = 'sound'
const listeners = new Set<() => void>()
let enabled = typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'on'
let ctx: AudioContext | null = null

export const soundStore = {
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  get: () => enabled,
  server: () => false,
}

export function setSound(on: boolean) {
  enabled = on
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // storage unavailable: the choice lasts for this visit
  }
  listeners.forEach((fn) => fn())
  if (on) {
    play('toggle')
    void startMusic()
  } else {
    stopMusic()
  }
}

function audio(): AudioContext | null {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** A short tone sliding from `freq` to `to`, with a soft attack and an exponential fade. */
function tone(c: AudioContext, freq: number, { to = freq, dur = 0.08, type = 'sine' as OscillatorType, gain = 0.06, delay = 0 } = {}) {
  const t0 = c.currentTime + delay
  const osc = c.createOscillator()
  const amp = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  osc.frequency.exponentialRampToValueAtTime(to, t0 + dur)
  amp.gain.setValueAtTime(0.0001, t0)
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.008)
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(amp).connect(c.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

/** A burst of filtered noise whose band sweeps from `from` to `to` Hz: whooshes and paper sounds. */
function noise(c: AudioContext, { dur = 0.2, from = 600, to = 2400, gain = 0.1, q = 1.2, delay = 0 } = {}) {
  const t0 = c.currentTime + delay
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buffer
  const band = c.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = q
  band.frequency.setValueAtTime(from, t0)
  band.frequency.exponentialRampToValueAtTime(to, t0 + dur)
  const amp = c.createGain()
  amp.gain.setValueAtTime(0.0001, t0)
  amp.gain.exponentialRampToValueAtTime(gain, t0 + dur * 0.35)
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(band).connect(amp).connect(c.destination)
  src.start(t0)
  src.stop(t0 + dur + 0.02)
}

let last = 0

export function play(name: SoundName) {
  if (!enabled || typeof window === 'undefined') return
  // one sound at a time when several handlers fire for the same gesture
  const now = performance.now()
  if (now - last < 35) return
  last = now
  const c = audio()
  if (!c) return
  switch (name) {
    case 'tap':
      tone(c, 1100, { to: 520, dur: 0.05, type: 'triangle', gain: 0.05 })
      break
    case 'swipe':
      noise(c, { dur: 0.22, from: 500, to: 2600, gain: 0.09 })
      tone(c, 420, { to: 640, dur: 0.12, gain: 0.02, delay: 0.04 })
      break
    case 'flip':
      noise(c, { dur: 0.14, from: 2200, to: 700, gain: 0.08, q: 2 })
      tone(c, 900, { to: 450, dur: 0.04, type: 'triangle', gain: 0.04, delay: 0.12 })
      break
    case 'open':
      tone(c, 523, { dur: 0.1, gain: 0.05 })
      tone(c, 784, { dur: 0.16, gain: 0.05, delay: 0.07 })
      break
    case 'close':
      tone(c, 784, { dur: 0.1, gain: 0.045 })
      tone(c, 523, { dur: 0.16, gain: 0.045, delay: 0.07 })
      break
    case 'toggle':
      tone(c, 660, { dur: 0.06, type: 'triangle', gain: 0.05 })
      tone(c, 990, { dur: 0.08, type: 'triangle', gain: 0.05, delay: 0.05 })
      break
    case 'success':
      tone(c, 880, { dur: 0.1, gain: 0.05 })
      tone(c, 1320, { dur: 0.22, gain: 0.05, delay: 0.08 })
      break
  }
}

/* ---------------------------------------------------------------- music -- */

const MUSIC_URL = '/audio/background.mp3'
const MUSIC_VOLUME = 0.22
const FADE_IN = 2
const FADE_OUT = 0.8

/** Downloaded and decoded once, only when the music is first turned on. */
let musicBuffer: Promise<AudioBuffer | null> | null = null
let music: { src: AudioBufferSourceNode; gain: GainNode } | null = null
/** The latest intent: loading is async, so a quick on → off must not start the music late. */
let musicWanted = false

function loadMusic(c: AudioContext) {
  musicBuffer ??= fetch(MUSIC_URL)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((data) => c.decodeAudioData(data))
    .catch(() => {
      musicBuffer = null // try again next time
      return null
    })
  return musicBuffer
}

async function startMusic() {
  musicWanted = true
  const c = audio()
  if (!c || music) return
  const buffer = await loadMusic(c)
  if (!buffer || !musicWanted || music) return
  // a buffer source loops without the gap an <audio loop> element leaves at each restart
  const src = c.createBufferSource()
  src.buffer = buffer
  src.loop = true
  const gain = c.createGain()
  const t = c.currentTime
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, t + FADE_IN)
  src.connect(gain).connect(c.destination)
  src.start()
  music = { src, gain }
}

function stopMusic() {
  musicWanted = false
  if (!music || !ctx) return
  const { src, gain } = music
  music = null
  const t = ctx.currentTime
  gain.gain.cancelScheduledValues(t)
  gain.gain.setValueAtTime(gain.gain.value, t)
  gain.gain.linearRampToValueAtTime(0, t + FADE_OUT)
  src.stop(t + FADE_OUT + 0.05)
}

/**
 * Starts the music for visitors who left the sound on last time: browsers only allow audio
 * after a gesture, so it waits for the first click or key press. Pauses while the tab is hidden.
 */
export function installMusic() {
  const kick = () => {
    if (enabled) void startMusic()
  }
  const onVisibility = () => {
    if (!ctx) return
    if (document.hidden) void ctx.suspend()
    else if (enabled) void ctx.resume()
  }
  window.addEventListener('pointerdown', kick, { once: true, capture: true })
  window.addEventListener('keydown', kick, { once: true, capture: true })
  document.addEventListener('visibilitychange', onVisibility)
  return () => {
    window.removeEventListener('pointerdown', kick, { capture: true })
    window.removeEventListener('keydown', kick, { capture: true })
    document.removeEventListener('visibilitychange', onVisibility)
  }
}

/** Global click listener: plays the clicked control's sound (see the module comment). */
export function installClickSounds() {
  const onClick = (e: MouseEvent) => {
    if (!enabled) return
    const target = e.target as Element | null
    const control = target?.closest('a[href], button, [role="tab"], [role="button"], summary, select, input[type="checkbox"], input[type="radio"]')
    if (!control || (control as HTMLButtonElement).disabled) return
    const named = control.closest('[data-sound]')?.getAttribute('data-sound')
    if (named === 'none') return
    play((named as SoundName) || 'tap')
  }
  // capture phase: some controls (the lightbox) stop their clicks from bubbling
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
