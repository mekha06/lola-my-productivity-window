
type SpeechBubbleProps = {
  message: string
  speaker?: string
}

function SpeechBubble({
  message,
  speaker = 'LolaCat'
}: SpeechBubbleProps): React.JSX.Element {
  return (
    <div className="speech-bubble">
      <span className="speech-bubble-speaker">{speaker}</span>
      <p>{message}</p>
    </div>
  )
}

export default SpeechBubble
