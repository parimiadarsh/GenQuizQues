import { useEffect, useRef, useState } from 'react'

type SpeechResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>
}

type SpeechErrorEvent = {
  error: string
}

type SpeechRecognizer = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((event: SpeechResultEvent) => void) | null
  onerror: ((event: SpeechErrorEvent) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognizerCtor = new () => SpeechRecognizer

type Props = {
  guess: string
  miss: boolean
  onGuess: (value: string) => void
  onSubmit: (value: string) => void
}

function speechCtor(): SpeechRecognizerCtor | null {
  const host = window as Window & {
    SpeechRecognition?: SpeechRecognizerCtor
    webkitSpeechRecognition?: SpeechRecognizerCtor
  }
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null
}

export function AnswerForm({ guess, miss, onGuess, onSubmit }: Props) {
  const [listening, setListening] = useState(false)
  const [speechNote, setSpeechNote] = useState('')
  const recognizer = useRef<SpeechRecognizer | null>(null)
  const canSpeak = speechCtor() !== null

  useEffect(() => {
    return () => {
      recognizer.current?.stop()
    }
  }, [])

  function speak() {
    const Ctor = speechCtor()
    if (!Ctor) {
      setSpeechNote('This browser cannot hear speech. Type the answer instead.')
      return
    }
    if (listening) {
      recognizer.current?.stop()
      return
    }

    const next = new Ctor()
    next.lang = 'en-US'
    next.interimResults = false
    next.continuous = false
    next.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript?.trim() ?? ''
      if (!spoken) {
        setSpeechNote('I did not catch that. Try speaking again, or type the answer.')
        return
      }
      onGuess(spoken)
      setSpeechNote(`Heard: ${spoken}`)
      onSubmit(spoken)
    }
    next.onerror = (event) => {
      if (event.error === 'not-allowed') {
        setSpeechNote('Microphone permission is off. Type the answer instead.')
      } else if (event.error !== 'aborted') {
        setSpeechNote('Could not hear that. Try speaking again, or type the answer.')
      }
    }
    next.onend = () => setListening(false)
    recognizer.current = next
    setSpeechNote('Listening… say the answer.')
    setListening(true)
    try {
      next.start()
    } catch {
      setListening(false)
      setSpeechNote('Could not start the microphone. Type the answer instead.')
    }
  }

  return (
    <form
      className="answer-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(guess)
      }}
    >
      <label htmlFor="answer-input">Type or speak the answer</label>
      <div className="answer-controls">
        <input
          id="answer-input"
          data-testid="answer-input"
          value={guess}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Your answer"
          onChange={(event) => onGuess(event.target.value)}
        />
        <button type="button" data-testid="btn-speak" onClick={speak} disabled={!canSpeak}>
          {listening ? 'Stop' : 'Speak'}
        </button>
        <button type="submit" className="primary" data-testid="btn-submit">Check</button>
      </div>
      {!canSpeak && <p className="note">Speaking needs a browser with speech recognition. Typing still works.</p>}
      {speechNote && <p className="note" data-testid="speech-note">{speechNote}</p>}
      {miss && <p className="miss" data-testid="guess-miss">Not yet. Try again, ask for a hint, or show the answer.</p>}
    </form>
  )
}
