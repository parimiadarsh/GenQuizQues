import { useEffect, useMemo, useState } from 'react'
import { answersMatch } from './answers'
import { AnswerForm } from './components/AnswerForm'
import { ClueView } from './components/ClueView'
import { packIds, packSize } from './data/catalog'
import { emptySession, GAMES, gameName, isProgressive, pointsForRound, ROUND_CHOICES, shuffle, sideLabel } from './games'
import { answerFor, hintFor, pictureItem, totalSteps } from './lookup'
import { clearSession, loadSession, saveSession } from './session'
import type { GameId, Session, Side } from './types'

export default function App() {
  const [session, setSession] = useState<Session>(() => {
    const saved = loadSession()
    if (saved.gameId === 'picture-clues' && saved.deck.some((id) => !pictureItem(id))) {
      clearSession()
      return emptySession()
    }
    return saved
  })
  const [guess, setGuess] = useState('')
  const [miss, setMiss] = useState(false)

  useEffect(() => {
    saveSession(session)
  }, [session])

  useEffect(() => {
    if (session.phase === 'answer') {
      document.querySelector('[data-testid="answer-panel"]')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }, [session.phase, session.roundIndex])

  const itemId = session.deck[session.roundIndex]
  const steps = session.gameId && itemId
    ? totalSteps(session.gameId, itemId, session.pictureReveal === 'bits')
    : 1
  const worth = session.gameId
    ? pointsForRound(session.gameId, session.pictureReveal, session.stepsShown, steps)
    : 1
  const progressive = session.gameId ? isProgressive(session.gameId, session.pictureReveal) : false
  const canAdvance = progressive && session.phase === 'clue' && session.stepsShown < steps

  const scoreLine = useMemo(() => {
    if (session.teamMode === 'teams') {
      return `${session.teamA} ${session.scores.a} · ${session.teamB} ${session.scores.b}`
    }
    return `Score ${session.scores.group}`
  }, [session])

  function update(patch: Partial<Session>) {
    setSession((current) => ({ ...current, ...patch }))
  }

  function clearGuess() {
    setGuess('')
    setMiss(false)
  }

  function goHome() {
    clearGuess()
    setSession(emptySession())
    clearSession()
  }

  function openSetup(gameId: GameId) {
    clearGuess()
    setSession({
      ...emptySession(),
      screen: 'setup',
      gameId,
      rounds: Math.min(5, packSize(gameId)),
    })
  }

  function startGame() {
    if (!session.gameId) return
    clearGuess()
    const ids = shuffle(packIds(session.gameId)).slice(0, session.rounds)
    setSession({
      ...session,
      screen: 'play',
      deck: ids,
      roundIndex: 0,
      stepsShown: 1,
      hintShown: false,
      phase: 'clue',
      scores: { group: 0, a: 0, b: 0 },
      upNext: 'a',
      lastPoints: 0,
      lastSide: null,
    })
  }

  function award(side: Side) {
    setSession((current) => ({
      ...current,
      phase: 'answer',
      lastPoints: worth,
      lastSide: side,
      scores: { ...current.scores, [side]: current.scores[side] + worth },
    }))
  }

  function submitGuess(value: string) {
    if (!session.gameId || !itemId || session.phase !== 'clue') return
    const answer = answerFor(session.gameId, itemId)
    if (!answersMatch(value, answer)) {
      setMiss(true)
      return
    }
    setMiss(false)
    award(session.teamMode === 'teams' ? session.upNext : 'group')
  }

  function reveal() {
    update({ phase: 'answer', lastPoints: 0, lastSide: null })
  }

  function skip() {
    advanceRound(false)
  }

  function advanceRound(keepAward: boolean) {
    clearGuess()
    setSession((current) => {
      const nextIndex = current.roundIndex + 1
      const finished = nextIndex >= current.deck.length
      return {
        ...current,
        screen: finished ? 'results' : 'play',
        roundIndex: finished ? current.roundIndex : nextIndex,
        stepsShown: 1,
        hintShown: false,
        phase: 'clue',
        upNext: current.teamMode === 'teams' ? (current.upNext === 'a' ? 'b' : 'a') : current.upNext,
        lastPoints: keepAward ? current.lastPoints : 0,
        lastSide: keepAward ? current.lastSide : null,
      }
    })
  }

  if (session.screen === 'home') {
    const canResume = session.gameId && session.deck.length > 0 && session.screen === 'home'
    return (
      <main className="app">
        <header className="hero">
          <p className="kicker">Shared-screen party game</p>
          <h1>Clue Night</h1>
          <p className="lede">Pick a game. Everyone sees the clue, then types or speaks the answer. The score keeps itself.</p>
        </header>
        {canResume && (
          <button className="resume" type="button" onClick={() => update({ screen: 'play' })}>
            Resume {gameName(session.gameId!)}
          </button>
        )}
        <section className="game-grid">
          {GAMES.map((game) => (
            <button key={game.id} className="game-card" type="button" data-testid={`game-${game.id}`} onClick={() => openSetup(game.id)}>
              <strong>{game.name}</strong>
              <span>{game.blurb}</span>
            </button>
          ))}
        </section>
      </main>
    )
  }

  if (session.screen === 'setup' && session.gameId) {
    const maxRounds = packSize(session.gameId)
    return (
      <main className="app narrow">
        <button className="text-btn" type="button" onClick={goHome}>Back</button>
        <p className="kicker">Setup</p>
        <h1>{gameName(session.gameId)}</h1>
        <section className="panel">
          <h2>Who is playing?</h2>
          <div className="choice-row">
            <button type="button" className={session.teamMode === 'group' ? 'choice on' : 'choice'} onClick={() => update({ teamMode: 'group' })}>One group</button>
            <button type="button" className={session.teamMode === 'teams' ? 'choice on' : 'choice'} data-testid="mode-teams" onClick={() => update({ teamMode: 'teams' })}>Two teams</button>
          </div>
          {session.teamMode === 'teams' && (
            <div className="name-row">
              <label>Team one<input value={session.teamA} onChange={(event) => update({ teamA: event.target.value || 'Sun' })} /></label>
              <label>Team two<input value={session.teamB} onChange={(event) => update({ teamB: event.target.value || 'Moon' })} /></label>
            </div>
          )}
        </section>
        <section className="panel">
          <h2>Rounds</h2>
          <div className="choice-row">
            {ROUND_CHOICES.filter((count) => count <= maxRounds).map((count) => (
              <button key={count} type="button" className={session.rounds === count ? 'choice on' : 'choice'} onClick={() => update({ rounds: count })}>{count}</button>
            ))}
          </div>
        </section>
        {session.gameId === 'picture-clues' && (
          <section className="panel">
            <h2>How should the picture appear?</h2>
            <div className="choice-row">
              <button type="button" className={session.pictureReveal === 'bits' ? 'choice on' : 'choice'} data-testid="reveal-bits" onClick={() => update({ pictureReveal: 'bits' })}>Bit by bit</button>
              <button type="button" className={session.pictureReveal === 'whole' ? 'choice on' : 'choice'} data-testid="reveal-whole" onClick={() => update({ pictureReveal: 'whole' })}>Whole picture</button>
            </div>
            <p className="note">Categories are mixed. The next picture is dealt at random.</p>
          </section>
        )}
        <button className="primary" type="button" data-testid="start-game" onClick={startGame}>Start</button>
      </main>
    )
  }

  if (session.screen === 'results') {
    return (
      <main className="app narrow">
        <p className="kicker">Results</p>
        <h1>{session.gameId ? gameName(session.gameId) : 'Game over'}</h1>
        <section className="panel results">
          {session.teamMode === 'teams' ? (
            <>
              <p data-testid="score-a">{session.teamA}: {session.scores.a}</p>
              <p data-testid="score-b">{session.teamB}: {session.scores.b}</p>
            </>
          ) : (
            <p data-testid="score-group">The group: {session.scores.group}</p>
          )}
        </section>
        <button className="primary" type="button" onClick={() => session.gameId && openSetup(session.gameId)}>Play again</button>
        <button className="text-btn" type="button" onClick={goHome}>Choose another game</button>
      </main>
    )
  }

  if (!session.gameId || !itemId) {
    return (
      <main className="app narrow">
        <h1>No clue left</h1>
        <button className="primary" type="button" onClick={goHome}>Back home</button>
      </main>
    )
  }

  return (
    <main className="app play">
      <header className="play-top">
        <button className="text-btn" type="button" onClick={goHome}>End</button>
        <div>
          <p className="kicker">{gameName(session.gameId)}</p>
          <p>Round {session.roundIndex + 1} of {session.deck.length}</p>
        </div>
        <p className="score" data-testid="score-line">{scoreLine}</p>
      </header>

      {session.teamMode === 'teams' && session.phase === 'clue' && (
        <p className="turn">{sideLabel(session, session.upNext)} answers this round.</p>
      )}

      <ClueView session={session} itemId={itemId} />

      {session.phase === 'clue' && session.hintShown && (
        <p className="hint" data-testid="hint-text">Hint: {hintFor(session.gameId, itemId)}</p>
      )}

      {session.phase === 'clue' && (
        <p className="worth">This clue is worth {worth} {worth === 1 ? 'point' : 'points'}.</p>
      )}

      {session.phase === 'clue' && (
        <AnswerForm
          guess={guess}
          miss={miss}
          onGuess={(value) => {
            setGuess(value)
            setMiss(false)
          }}
          onSubmit={submitGuess}
        />
      )}

      {session.phase === 'answer' && (
        <section className="answer" data-testid="answer-panel">
          <p className="eyebrow">Answer</p>
          <h2 data-testid="answer-text">{answerFor(session.gameId, itemId)}</h2>
          {session.lastSide ? (
            <p>{sideLabel(session, session.lastSide)} scored {session.lastPoints}.</p>
          ) : (
            <p>No points this round.</p>
          )}
        </section>
      )}

      <footer className="play-bar">
        {session.phase === 'clue' ? (
          <>
            {canAdvance && (
              <button type="button" data-testid="btn-next-clue" onClick={() => update({ stepsShown: session.stepsShown + 1 })}>
                {session.gameId === 'picture-clues' ? 'Next bit' : session.gameId === 'dumb-charades' ? 'Next still' : 'Next clue'}
              </button>
            )}
            {session.gameId === 'picture-clues' && session.pictureReveal === 'bits' && session.stepsShown < steps && (
              <button type="button" data-testid="btn-show-whole" onClick={() => update({ stepsShown: steps })}>Show whole picture</button>
            )}
            <button type="button" data-testid="btn-hint" onClick={() => update({ hintShown: true })} disabled={session.hintShown}>Hint</button>
            <button type="button" data-testid="btn-reveal" onClick={reveal}>Show answer</button>
            <button type="button" data-testid="btn-skip" onClick={skip}>Skip</button>
          </>
        ) : (
          <button type="button" className="primary" data-testid="btn-next-round" onClick={() => advanceRound(true)}>
            {session.roundIndex + 1 >= session.deck.length ? 'See results' : 'Next round'}
          </button>
        )}
      </footer>
    </main>
  )
}
