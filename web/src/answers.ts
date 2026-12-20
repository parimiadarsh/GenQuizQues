const SMALL_NUMBERS: Record<string, number> = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
}

const NAME_PARTICLES = new Set(['da', 'de', 'di', 'van', 'von', 'del', 'la', 'le', 'bin', 'al', 'ibn', 'dos', 'das'])
const NOT_NAME_WORDS = new Set([
  'a', 'an', 'the', 'of', 'and', 'or', 'to', 'in', 'on', 'for',
  'twinkle', 'little', 'star', 'let', 'it', 'go', 'over', 'rainbow',
])

function wordsOf(value: string): string[] {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((word) => word && !['a', 'an', 'the'].includes(word))
}

function numberFromWords(words: string[]): string | null {
  if (words.length === 1 && /^\d+$/.test(words[0])) return String(Number(words[0]))
  if (words.length === 0) return null

  let total = 0
  let current = 0
  let sawNumber = false

  for (const word of words) {
    if (word === 'and') continue
    if (word in SMALL_NUMBERS) {
      current += SMALL_NUMBERS[word]
      sawNumber = true
      continue
    }
    if (word === 'hundred') {
      current = (current || 1) * 100
      sawNumber = true
      continue
    }
    if (word === 'thousand' || word === 'million') {
      const scale = word === 'thousand' ? 1000 : 1_000_000
      current = (current || 1) * scale
      total += current
      current = 0
      sawNumber = true
      continue
    }
    return null
  }

  if (!sawNumber) return null
  return String(total + current)
}

function joined(words: string[]): string {
  return numberFromWords(words) ?? words.join('')
}

export function normalizeAnswer(value: string): string {
  return joined(wordsOf(value))
}

function looksLikePersonName(answer: string): boolean {
  const raw = answer.trim().split(/\s+/).filter(Boolean)
  if (raw.length < 3) return false
  return raw.every((word) => {
    const clean = word.replace(/[^A-Za-z]/g, '')
    if (!clean) return false
    const lower = clean.toLowerCase()
    if (NOT_NAME_WORDS.has(lower)) return false
    if (NAME_PARTICLES.has(lower)) return true
    return /^[A-Z][a-z]+$/.test(clean)
  })
}

function nameParts(answer: string): string[] {
  const words = wordsOf(answer)
  if (words.length < 3) return []
  const accepted = new Set<string>([words.join('')])
  accepted.add(words[0] + words[words.length - 1])
  for (let start = 0; start < words.length; start += 1) {
    for (let end = start + 2; end <= words.length; end += 1) {
      accepted.add(words.slice(start, end).join(''))
    }
  }
  return [...accepted]
}

export function answersMatch(guess: string, answer: string): boolean {
  const typed = normalizeAnswer(guess)
  if (!typed) return false
  if (typed === normalizeAnswer(answer)) return true
  if (!looksLikePersonName(answer)) return false
  return nameParts(answer).includes(typed)
}
