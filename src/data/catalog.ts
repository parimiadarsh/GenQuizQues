import { CHARADES } from './charades'
import { PICTURES } from './pictures'
import { RIDDLES } from './riddles'
import { TRIVIA } from './trivia'
import { TWENTY } from './twenty'
import { WHO_AM_I } from './whoAmI'
import { WORD_CLUES } from './wordClues'
import type { GameId } from '../types'

export function packIds(gameId: GameId): string[] {
  switch (gameId) {
    case 'trivia':
      return TRIVIA.map((item) => item.id)
    case 'riddles':
      return RIDDLES.map((item) => item.id)
    case 'who-am-i':
      return WHO_AM_I.map((item) => item.id)
    case 'word-clues':
      return WORD_CLUES.map((item) => item.id)
    case 'twenty-questions':
      return TWENTY.map((item) => item.id)
    case 'dumb-charades':
      return CHARADES.map((item) => item.id)
    case 'picture-clues':
      return PICTURES.map((item) => item.id)
  }
}

export function packSize(gameId: GameId): number {
  return packIds(gameId).length
}

export {
  CHARADES,
  PICTURES,
  RIDDLES,
  TRIVIA,
  TWENTY,
  WHO_AM_I,
  WORD_CLUES,
}
