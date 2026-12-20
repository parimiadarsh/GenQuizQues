import type { GameId, GameInfo, Session, Side } from './types'

export const GAMES: GameInfo[] = [
  { id: 'trivia', name: 'Trivia', blurb: 'A category and a question. Type or speak the answer.' },
  { id: 'riddles', name: 'Riddles', blurb: 'One riddle. Ask for a hint if the room is stuck.' },
  { id: 'who-am-i', name: 'Who am I', blurb: 'Clues appear one at a time. Earlier guesses score more.' },
  { id: 'word-clues', name: 'Word clues', blurb: 'A cryptic line or a blank. Find the hidden word.' },
  { id: 'twenty-questions', name: '20 Questions', blurb: 'Short clues, one after another. Guess whenever you like.' },
  { id: 'dumb-charades', name: 'Dumb charades', blurb: 'Three stills, each clearer than the last. Song or movie.' },
  { id: 'picture-clues', name: 'Picture clues', blurb: 'A rebus. Read the whole picture. Categories stay shuffled.' },
]

export function gameName(id: GameId): string {
  return GAMES.find((game) => game.id === id)?.name ?? id
}

export function isProgressive(gameId: GameId): boolean {
  return gameId === 'who-am-i' || gameId === 'twenty-questions' || gameId === 'dumb-charades'
}

export function pointsForRound(
  gameId: GameId,
  stepsShown: number,
  totalSteps: number,
): number {
  if (!isProgressive(gameId)) return 1
  const shown = Math.max(1, stepsShown)
  const total = Math.max(1, totalSteps)
  if (total <= 3) return Math.max(1, total - shown + 1)
  const band = Math.ceil((shown / total) * 3)
  return Math.max(1, 4 - band)
}

export function emptySession(): Session {
  return {
    screen: 'home',
    gameId: null,
    teamMode: 'group',
    teamA: 'Sun',
    teamB: 'Moon',
    rounds: 0,
    pictureReveal: 'whole',
    deck: [],
    roundIndex: 0,
    stepsShown: 1,
    hintShown: false,
    phase: 'clue',
    scores: { group: 0, a: 0, b: 0 },
    upNext: 'a',
    lastPoints: 0,
    lastSide: null,
  }
}

export function sideLabel(session: Session, side: Side): string {
  if (side === 'a') return session.teamA
  if (side === 'b') return session.teamB
  return 'The group'
}

export function shuffle<T>(items: T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = next[i]
    next[i] = next[j]
    next[j] = current
  }
  return next
}
