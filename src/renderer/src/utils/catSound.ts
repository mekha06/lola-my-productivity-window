export function playRetroMeow(): void {
  const audio = new AudioContext()

  if (audio.state === 'suspended') {
    void audio.resume()
  }

  const oscillator = audio.createOscillator()
  const volume = audio.createGain()

  const now = audio.currentTime

  // 8-bit square-wave sound
  oscillator.type = 'square'

  // Playful rising and falling pitch
  oscillator.frequency.setValueAtTime(650, now)
  oscillator.frequency.exponentialRampToValueAtTime(950, now + 0.08)
  oscillator.frequency.exponentialRampToValueAtTime(420, now + 0.22)
  oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.35)

  // Volume envelope
  volume.gain.setValueAtTime(0.001, now)
  volume.gain.linearRampToValueAtTime(0.12, now + 0.03)
  volume.gain.setValueAtTime(0.12, now + 0.18)
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.38)

  oscillator.connect(volume)
  volume.connect(audio.destination)

  oscillator.start(now)
  oscillator.stop(now + 0.4)

  oscillator.onended = () => {
    void audio.close()
  }
}
