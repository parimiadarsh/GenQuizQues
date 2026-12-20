export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(a|an|the)\b/g, ' ')
    .replace(/\s+/g, '')
}

export function answersMatch(guess: string, answer: string): boolean {
  const typed = normalizeAnswer(guess)
  return typed.length > 0 && typed === normalizeAnswer(answer)
}
