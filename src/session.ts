import { emptySession } from './games'
import type { Session } from './types'

const KEY = 'clue-night-session'

export function loadSession(): Session {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptySession()
    const parsed = JSON.parse(raw) as Session
    if (!parsed || typeof parsed !== 'object') return emptySession()
    return { ...emptySession(), ...parsed, scores: { ...emptySession().scores, ...parsed.scores } }
  } catch {
    return emptySession()
  }
}

export function saveSession(session: Session) {
  localStorage.setItem(KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(KEY)
}
