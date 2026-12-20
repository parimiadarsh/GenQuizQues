import { CHARADES, PICTURES, RIDDLES, TRIVIA, TWENTY, WHO_AM_I, WORD_CLUES } from './data/catalog'
import type { CharadeItem, GameId, PictureItem, RiddleItem, TriviaItem, TwentyItem, WhoAmIItem, WordClueItem } from './types'

export function totalSteps(gameId: GameId, itemId: string, pictureBits: boolean): number {
  if (gameId === 'who-am-i') return WHO_AM_I.find((item) => item.id === itemId)?.clues.length ?? 1
  if (gameId === 'twenty-questions') return TWENTY.find((item) => item.id === itemId)?.clues.length ?? 1
  if (gameId === 'dumb-charades') return 3
  if (gameId === 'picture-clues' && pictureBits) return PICTURES.find((item) => item.id === itemId)?.bitCount ?? 1
  return 1
}

export function answerFor(gameId: GameId, itemId: string): string {
  switch (gameId) {
    case 'trivia':
      return TRIVIA.find((item) => item.id === itemId)?.answer ?? ''
    case 'riddles':
      return RIDDLES.find((item) => item.id === itemId)?.answer ?? ''
    case 'who-am-i':
      return WHO_AM_I.find((item) => item.id === itemId)?.answer ?? ''
    case 'word-clues':
      return WORD_CLUES.find((item) => item.id === itemId)?.answer ?? ''
    case 'twenty-questions':
      return TWENTY.find((item) => item.id === itemId)?.answer ?? ''
    case 'dumb-charades':
      return CHARADES.find((item) => item.id === itemId)?.answer ?? ''
    case 'picture-clues':
      return PICTURES.find((item) => item.id === itemId)?.answer ?? ''
  }
}

export function hintFor(gameId: GameId, itemId: string): string {
  switch (gameId) {
    case 'trivia':
      return TRIVIA.find((item) => item.id === itemId)?.hint ?? ''
    case 'riddles':
      return RIDDLES.find((item) => item.id === itemId)?.hint ?? ''
    case 'who-am-i':
      return WHO_AM_I.find((item) => item.id === itemId)?.hint ?? ''
    case 'word-clues':
      return WORD_CLUES.find((item) => item.id === itemId)?.hint ?? ''
    case 'twenty-questions':
      return TWENTY.find((item) => item.id === itemId)?.hint ?? ''
    case 'dumb-charades':
      return CHARADES.find((item) => item.id === itemId)?.hint ?? ''
    case 'picture-clues':
      return PICTURES.find((item) => item.id === itemId)?.hint ?? ''
  }
}

export function triviaItem(id: string): TriviaItem | undefined {
  return TRIVIA.find((item) => item.id === id)
}

export function riddleItem(id: string): RiddleItem | undefined {
  return RIDDLES.find((item) => item.id === id)
}

export function whoItem(id: string): WhoAmIItem | undefined {
  return WHO_AM_I.find((item) => item.id === id)
}

export function wordItem(id: string): WordClueItem | undefined {
  return WORD_CLUES.find((item) => item.id === id)
}

export function twentyItem(id: string): TwentyItem | undefined {
  return TWENTY.find((item) => item.id === id)
}

export function charadeItem(id: string): CharadeItem | undefined {
  return CHARADES.find((item) => item.id === id)
}

export function pictureItem(id: string): PictureItem | undefined {
  return PICTURES.find((item) => item.id === id)
}
