export type SoundKind = 'correct' | 'incorrect' | 'success' | 'failure'

let audioContext: AudioContext | null = null

const TONES: Record<SoundKind, Array<{ freq: number; start: number; length: number }>> = {
  correct: [{ freq: 660, start: 0, length: 0.12 }],
  incorrect: [{ freq: 180, start: 0, length: 0.22 }],
  success: [
    { freq: 520, start: 0, length: 0.12 },
    { freq: 660, start: 0.13, length: 0.12 },
    { freq: 880, start: 0.26, length: 0.2 },
  ],
  failure: [
    { freq: 300, start: 0, length: 0.18 },
    { freq: 200, start: 0.2, length: 0.3 },
  ],
}

/** Plays a short synthesized tone. Does nothing when audio is unavailable. */
export function playSound(kind: SoundKind): void {
  if (typeof window === 'undefined') return
  const Ctx = window.AudioContext
  if (!Ctx) return
  try {
    audioContext ??= new Ctx()
    const ctx = audioContext
    if (ctx.state === 'suspended') void ctx.resume()
    const now = ctx.currentTime
    for (const tone of TONES[kind]) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = tone.freq
      gain.gain.setValueAtTime(0.0001, now + tone.start)
      gain.gain.exponentialRampToValueAtTime(0.08, now + tone.start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + tone.start + tone.length)
      osc.connect(gain).connect(ctx.destination)
      osc.start(now + tone.start)
      osc.stop(now + tone.start + tone.length + 0.02)
    }
  } catch {
    // Audio is optional. Ignore failures.
  }
}
