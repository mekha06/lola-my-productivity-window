
import './styles/lolacat.css'
import { useEffect, useState } from 'react'
import LolaCat from './components/LolaCat'
import SpeechBubble from './components/SpeechBubble'
import ItemsMenu from './components/ItemsMenu'

function App(): React.JSX.Element {
  const [message, setMessage] = useState(
    "Lola here hooman. Take my service you lil hooman!"
  )
  const [selectedItem, setSelectedItem] = useState('')
  const [isCatAwake, setIsCatAwake] = useState(false)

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
    setIsCatAwake(true)
    setMessage("Oh, hello! I'm happy seeing you master megi. What should we do today?")
    setSelectedItem('')
  }

  // LolaCat's spontaneous idle conversations
  useEffect(() => {
    if (!isCatAwake || selectedItem !== '') return

    const idleMessages = [
      "Megi, are you working or just staring at the screen?",
      "I wonder if there are any treats around...i need chimken",
      "Megs, don't forget to take a little break!",
      "I'm right here if you need me, hooman , but don't take me granted.",
      "Psst... how is your day going?",
      "It's nice having you around lil gal!",
      "Hooman, are we being productive today?",
      "Is santhi mimi cooking for you",
      "I hope you're making progress on your goals!",
      "Can I have your attention you lil hooman?",
      "Meow! Just checking if you're still there lady.",
      "You look busy. Should I supervise you my hooman?",
      "Remember, even humans need naps but not too much ha!"
    ]

    let idleTimer: ReturnType<typeof setTimeout>

    const showIdleMessage = (): void => {
      const randomIndex = Math.floor(
        Math.random() * idleMessages.length
      )

      setMessage(idleMessages[randomIndex])

      const nextDelay = 25000 + Math.random() * 20000

      idleTimer = setTimeout(showIdleMessage, nextDelay)
    }

    // First idle comment appears after 25 seconds
    idleTimer = setTimeout(showIdleMessage, 25000)

    return () => {
      clearTimeout(idleTimer)
    }
  }, [isCatAwake, selectedItem])

  return (
    <main className="lolacat-window">
      <header className="title-bar">
        <span className="title-icon">🐈</span>
        <span className="title">LolaCat</span>
        <span className="window-label">YOUR LITTLE COMPANION</span>
      </header>

      <section className="greeting-bar">
        <span>WELCOME BACK, HOOMAN!</span>
        <span>✦ LOLACAT'S ROOM, PLEASE KNOCK - KNOCK ✦</span>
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
