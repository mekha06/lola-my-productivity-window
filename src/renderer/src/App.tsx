
import './styles/lolacat.css'
import { useState } from 'react'
import LolaCat from './components/LolaCat'
import SpeechBubble from './components/SpeechBubble'
import ItemsMenu from './components/ItemsMenu'

function App(): React.JSX.Element {
  const [message, setMessage] = useState(
    "Lola here hooman. Take my service you lil hooman!"
  )
  const [selectedItem, setSelectedItem] = useState('')

  // Handles Navigate, Learn and Remind selections
  const handleItemSelect = (item: string): void => {
    setSelectedItem(item)

    const messages: Record<string, string> = {
      Navigate: "explore your laptop with me hooman. Where should we go ?",
      Learn: 'Ready to learn from lola today?',
      Remind: "megi organise your tasks. What should lola remind you about?"
    }

    setMessage(messages[item] ?? "Tell me what should we do next?")
  }

  // Handles LolaCat waking up
  const handleCatWake = (): void => {
    setMessage("Oh, hello! I'm happy seeing you master megi. What should we do today?")
    setSelectedItem('')
  }

  return (
    <main className="lolacat-window">
      <header className="title-bar">
        <span className="title-icon">🐈</span>
        <span className="title">LolaCat</span>
        <span className="window-label">YOUR LITTLE COMPANION</span>
      </header>

      <section className="greeting-bar">
        <span>WELCOME BACK, HOOMAN!</span>
        <span>✦ LOLACAT'S ROOM , PLEASE KNOCK - KNOCK ✦</span>
      </section>

      
<section className="main-scene">
  <div className="room-window">
    <span>✦</span>
    <span>✧</span>
    <span>✦</span>
  </div>

  <div className="room-plant plant-left">
    <span>🪴</span>
  </div>

  <div className="room-plant plant-right">
    <span>🌿</span>
  </div>

  <div className="character-area">
    <LolaCat onWake={handleCatWake} />
  </div>

  <div className="cat-cushion">
    <span>♡</span>
  </div>

  <SpeechBubble message={message} />
</section>


      <ItemsMenu onSelect={handleItemSelect} />

      <footer className="status-bar">
        <span>
          {selectedItem
            ? `SELECTED: ${selectedItem.toUpperCase()}`
            : 'STATUS: AT HOME'}
        </span>

        <span>♥ LOLAS IS HERE</span>
      </footer>
    </main>
  )
}

export default App
