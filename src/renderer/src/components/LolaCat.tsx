import { useState } from 'react'
import lolacatImage from '../assets/lolacat.webp'
import { playRetroMeow } from '../utils/catSound'

type LolaCatProps = {
  onWake?: () => void
}

function LolaCat({ onWake }: LolaCatProps): React.JSX.Element {
  const [isAwake, setIsAwake] = useState(false)

  const wakeCat = (): void => {
  if (isAwake) return

  setIsAwake(true)
  playRetroMeow()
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
        src={lolacatImage}
        alt="LolaCat, the pixel-art calico cat"
        className="lolacat-image"
        draggable={false}
      />

      <p>{isAwake ? 'Hello, friend!' : 'Zzz...'}</p>
    </div>
  )
}

export default LolaCat
