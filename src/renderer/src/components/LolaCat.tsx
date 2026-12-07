
import { useEffect, useState } from 'react'
import lolacatImage from '../assets/lolacat.webp'
import lolacatSleepImage from '../assets/lolacat-sleep.webp'
import meowSound from '../assets/meow.mp3'

type LolaCatProps = {
  onWake?: () => void
}

function LolaCat({ onWake }: LolaCatProps): React.JSX.Element {
  const [isAwake, setIsAwake] = useState(false)
  const [isBlinking, setIsBlinking] = useState(false)

  // Random blinking while LolaCat is awake
  useEffect(() => {
    if (!isAwake) return

    let blinkTimer: ReturnType<typeof setTimeout>
    let openTimer: ReturnType<typeof setTimeout>

    const blink = (): void => {
      setIsBlinking(true)

      // Open eyes after a brief blink
      openTimer = setTimeout(() => {
        setIsBlinking(false)
      }, 180)

      // Wait before the next blink
      blinkTimer = setTimeout(
        blink,
        2500 + Math.random() * 3000
      )
    }

    // First blink happens 2 seconds after waking
    blinkTimer = setTimeout(blink, 2000)

    return () => {
      clearTimeout(blinkTimer)
      clearTimeout(openTimer)
    }
  }, [isAwake])

  const wakeCat = (): void => {
  if (isAwake) return

  const audio = new Audio(meowSound)
  audio.volume = 0.6
  void audio.play().catch((error: unknown) => {
    console.error('Could not play LolaCat meow:', error)
  })

  setIsAwake(true)
  onWake?.()
}
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      wakeCat()
    }
  }

  // Choose the correct image
  const catImage =
    !isAwake || isBlinking
      ? lolacatSleepImage
      : lolacatImage

  return (
    <div
      className={`lolacat-character ${isAwake ? 'awake' : 'sleeping'}`}
      onClick={wakeCat}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={isAwake ? 'LolaCat is awake' : 'Wake up LolaCat'}
    >
      <img
        src={catImage}
        alt="LolaCat, the pixel-art calico cat"
        className="lolacat-image"
        draggable={false}
      />

      <p>{isAwake ? 'Hello, friend!' : 'Zzz...'}</p>
    </div>
  )
}

export default LolaCat
