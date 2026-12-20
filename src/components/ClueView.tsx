import { CharadeArt } from './CharadeArt'
import { PictureBoard } from './PictureBoard'
import { charadeItem, pictureItem, riddleItem, triviaItem, twentyItem, whoItem, wordItem } from '../lookup'
import type { Session } from '../types'

type Props = {
  session: Session
  itemId: string
}

export function ClueView({ session, itemId }: Props) {
  const gameId = session.gameId
  if (!gameId) return null

  if (gameId === 'trivia') {
    const item = triviaItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">{item.category}</p>
        <h2>{item.question}</h2>
      </div>
    )
  }

  if (gameId === 'riddles') {
    const item = riddleItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">Riddle</p>
        <h2>{item.riddle}</h2>
      </div>
    )
  }

  if (gameId === 'who-am-i') {
    const item = whoItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">Clue {session.stepsShown} of {item.clues.length}</p>
        <ol className="clue-list">
          {item.clues.slice(0, session.stepsShown).map((clue) => <li key={clue}>{clue}</li>)}
        </ol>
      </div>
    )
  }

  if (gameId === 'word-clues') {
    const item = wordItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">Word clue</p>
        <h2>{item.clue}</h2>
      </div>
    )
  }

  if (gameId === 'twenty-questions') {
    const item = twentyItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">{item.topic} · clue {session.stepsShown} of {item.clues.length}</p>
        <ol className="clue-list">
          {item.clues.slice(0, session.stepsShown).map((clue) => <li key={clue}>{clue}</li>)}
        </ol>
      </div>
    )
  }

  if (gameId === 'dumb-charades') {
    const item = charadeItem(itemId)
    if (!item) return null
    return (
      <div className="clue-card">
        <p className="eyebrow">{item.kind === 'song' ? 'Song' : 'Movie'} · still {session.stepsShown} of 3</p>
        <CharadeArt scene={item.scene} stage={session.stepsShown} />
      </div>
    )
  }

  const item = pictureItem(itemId)
  if (!item) return null
  const bits = session.pictureReveal === 'whole' ? item.bitCount : session.stepsShown
  return (
    <div className="clue-card picture-card">
      <p className="eyebrow">
        Picture clue
        {session.pictureReveal === 'bits' ? ` · bit ${session.stepsShown} of ${item.bitCount}` : ''}
      </p>
      <PictureBoard id={item.id} bitsShown={bits} />
    </div>
  )
}
