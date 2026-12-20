export type GameId =
  | 'trivia'
  | 'riddles'
  | 'who-am-i'
  | 'word-clues'
  | 'twenty-questions'
  | 'dumb-charades'
  | 'picture-clues'

export type PictureCategory =
  | 'people'
  | 'movies'
  | 'songs'
  | 'phrases'
  | 'places'
  | 'food'
  | 'everyday'

export type PictureLayout = 'join' | 'stack' | 'inside' | 'over'

export type TeamMode = 'group' | 'teams'
export type PictureReveal = 'whole' | 'bits'
export type Screen = 'home' | 'setup' | 'play' | 'results'
export type Side = 'group' | 'a' | 'b'

export type GameInfo = {
  id: GameId
  name: string
  blurb: string
}

export type TriviaItem = {
  id: string
  category: string
  question: string
  answer: string
  hint: string
}

export type RiddleItem = {
  id: string
  riddle: string
  answer: string
  hint: string
}

export type WhoAmIItem = {
  id: string
  answer: string
  clues: string[]
  hint: string
}

export type WordClueItem = {
  id: string
  clue: string
  answer: string
  hint: string
}

export type TwentyItem = {
  id: string
  answer: string
  topic: string
  clues: string[]
  hint: string
}

export type CharadeItem = {
  id: string
  answer: string
  kind: 'song' | 'movie'
  scene: string
  hint: string
}

export type PicturePart = {
  image?: string
  text?: string
}

export type PictureItem = {
  id: string
  answer: string
  category: PictureCategory
  hint: string
  bitCount: number
  layout: PictureLayout
  parts: PicturePart[]
}

export type Session = {
  screen: Screen
  gameId: GameId | null
  teamMode: TeamMode
  teamA: string
  teamB: string
  rounds: number
  pictureReveal: PictureReveal
  deck: string[]
  roundIndex: number
  stepsShown: number
  hintShown: boolean
  phase: 'clue' | 'answer'
  scores: Record<Side, number>
  upNext: 'a' | 'b'
  lastPoints: number
  lastSide: Side | null
}
