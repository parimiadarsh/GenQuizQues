import type { ReactNode } from 'react'

type Props = {
  id: string
  bitsShown: number
}

function Board({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <div className={dark ? 'rebus rebus-dark' : 'rebus'}>{children}</div>
}

function show(bitsShown: number, bit: number) {
  return bitsShown >= bit
}

export function PictureBoard({ id, bitsShown }: Props) {
  if (id === 'karaoke') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && (
            <svg viewBox="0 0 120 140" className="rebus-icon" aria-hidden="true">
              <rect x="58" y="18" width="50" height="42" rx="3" fill="#8a5a32" />
              <path d="M58 28 H108 M58 40 H108 M58 52 H108" stroke="#6b4226" strokeWidth="3" />
              <circle cx="42" cy="38" r="14" fill="#f3d2b8" />
              <path d="M28 30 Q42 10 56 30" fill="#b5523a" />
              <path d="M30 54 Q42 78 58 70" fill="#d6e27a" />
              <path d="M36 78 L30 118 M50 78 L58 118" stroke="#3d5a80" strokeWidth="8" strokeLinecap="round" />
              <path d="M34 70 H62" stroke="#1c140c" strokeWidth="4" />
            </svg>
          )}
          {show(bitsShown, 2) && <span className="rebus-o">O</span>}
          {show(bitsShown, 3) && (
            <svg viewBox="0 0 90 140" className="rebus-icon" aria-hidden="true">
              <circle cx="45" cy="38" r="24" fill="#1c140c" />
              <circle cx="45" cy="38" r="10" fill="#f6d453" />
              <rect x="38" y="58" width="14" height="58" fill="#1c140c" />
              <rect x="52" y="92" width="16" height="10" fill="#1c140c" />
              <rect x="52" y="110" width="12" height="10" fill="#1c140c" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'justice') {
    return (
      <Board dark>
        <div className="rebus-row ice-row">
          {['J', 'U', 'S', 'T'].map((letter, index) => (
            <div key={letter} className="ice">
              {show(bitsShown, 1) && <span className="ice-cube" />}
              {show(bitsShown, 2) && <span className="ice-letter">{letter}</span>}
              {!show(bitsShown, 1) && index === 0 && <span className="ice-letter">?</span>}
            </div>
          ))}
        </div>
      </Board>
    )
  }

  if (id === 'middle-school') {
    return (
      <Board>
        <div className="school-stack">
          {show(bitsShown, 1) && <div>SCHOOL</div>}
          <div className="school-mid">
            {show(bitsShown, 2) && <span className="school-arrow">→</span>}
            {show(bitsShown, 1) && <span>SCHOOL</span>}
          </div>
          {show(bitsShown, 1) && <div>SCHOOL</div>}
        </div>
      </Board>
    )
  }

  if (id === 'sideburns') {
    return (
      <Board>
        <div className="burns">
          <div className="burn-col">{show(bitsShown, 1) && ['B', 'U', 'R', 'N'].map((ch) => <span key={ch}>{ch}</span>)}</div>
          <div className="burn-col">{show(bitsShown, 2) && ['B', 'U', 'R', 'N'].map((ch) => <span key={`r-${ch}`}>{ch}</span>)}</div>
        </div>
      </Board>
    )
  }

  if (id === 'blanket') {
    return (
      <Board>
        <div className="blank-et">
          {show(bitsShown, 1) && <span className="blank-line" />}
          {show(bitsShown, 2) && <span className="et">ET</span>}
        </div>
      </Board>
    )
  }

  if (id === 'first-aid') {
    return (
      <Board>
        <div className="aid-stack">
          <span className={show(bitsShown, 2) ? 'aid under' : 'aid'}>{show(bitsShown, 1) ? 'aid' : ''}</span>
          <span className="aid">{show(bitsShown, 1) ? 'aid' : ''}</span>
          <span className="aid">{show(bitsShown, 1) ? 'aid' : ''}</span>
        </div>
      </Board>
    )
  }

  if (id === 'trail-mix') {
    return (
      <Board>
        <div className="trail-stack">
          {(show(bitsShown, 1) ? ['RALIT', 'ALITR'] : []).map((word) => <div key={word}>{word}</div>)}
          {(show(bitsShown, 2) ? ['TRAIL', 'ITLRA'] : []).map((word) => <div key={word}>{word}</div>)}
        </div>
      </Board>
    )
  }

  if (id === 'blue-moon') {
    return (
      <Board>
        {show(bitsShown, 1) && (
          <div className="moon-word">
            M<span className={show(bitsShown, 2) ? 'blue' : ''}>O</span>
            <span className={show(bitsShown, 2) ? 'blue' : ''}>O</span>
            NCE<span className={show(bitsShown, 2) ? 'blue' : ''}>O</span>N
          </div>
        )}
      </Board>
    )
  }

  if (id === 'growing-old') {
    return (
      <Board>
        <div className="grow-old">
          {show(bitsShown, 1) && <span className="grow-d">D</span>}
          {show(bitsShown, 2) && <span className="grow-l">L</span>}
          {show(bitsShown, 1) && <span className="grow-o">O</span>}
        </div>
      </Board>
    )
  }

  if (id === 'shot-dark') {
    return (
      <Board>
        <div className={show(bitsShown, 2) ? 'shot-panel deep' : 'shot-panel'}>{show(bitsShown, 1) ? 'SHOT' : ''}</div>
      </Board>
    )
  }

  if (id === 'excuse-me') {
    return (
      <Board>
        <div className="excuse">
          {show(bitsShown, 1) && <span>X</span>}
          {show(bitsShown, 2) && <span>QQ</span>}
          {show(bitsShown, 3) && <span>ME</span>}
        </div>
      </Board>
    )
  }

  if (id === 'ready-to-go') {
    return (
      <Board>
        <div className="ready">
          {show(bitsShown, 1) && <span className="red-e">E</span>}
          {show(bitsShown, 2) && <span>GO GO</span>}
        </div>
      </Board>
    )
  }

  if (id === 'out-of-shape') {
    return (
      <Board>
        <div className="out-shape">
          {show(bitsShown, 1) && <div>OUT</div>}
          {show(bitsShown, 1) && <div>OF</div>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 120 100" className="pentagon" aria-hidden="true">
              <polygon points="60,8 112,42 92,92 28,92 8,42" fill="none" stroke="#1c140c" strokeWidth="8" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'batman') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && (
            <svg viewBox="0 0 140 80" className="rebus-icon wide" aria-hidden="true">
              <path d="M10 50 Q40 10 70 40 Q100 10 130 50 Q100 42 70 58 Q40 42 10 50Z" fill="#1c140c" />
            </svg>
          )}
          {show(bitsShown, 2) && <span className="rebus-word">MAN</span>}
        </div>
      </Board>
    )
  }

  if (id === 'spiderman') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && (
            <svg viewBox="0 0 100 90" className="rebus-icon" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="14" ry="18" fill="#1c140c" />
              <circle cx="50" cy="28" r="8" fill="#1c140c" />
              <path d="M36 40 L12 28 M36 50 L10 50 M36 60 L14 74 M64 40 L88 28 M64 50 L90 50 M64 60 L86 74" stroke="#1c140c" strokeWidth="4" fill="none" />
            </svg>
          )}
          {show(bitsShown, 2) && <span className="rebus-word">MAN</span>}
        </div>
      </Board>
    )
  }

  if (id === 'cinderella') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word ash">CINDER</span>}
          {show(bitsShown, 2) && <span className="rebus-word">ELLA</span>}
        </div>
      </Board>
    )
  }

  if (id === 'snow-white') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="star cold">❄</span>}
          {show(bitsShown, 2) && <span className="rebus-word">WHITE</span>}
        </div>
      </Board>
    )
  }

  if (id === 'lion-king') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">LION</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 90 70" className="rebus-icon" aria-hidden="true">
              <polygon points="10,55 20,18 35,40 45,12 55,40 70,18 80,55" fill="#f0b429" stroke="#1c140c" strokeWidth="4" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'jaws') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">JAW</span>}
          {show(bitsShown, 2) && <span className="rebus-word">S</span>}
        </div>
      </Board>
    )
  }

  if (id === 'up-movie') {
    return (
      <Board>
        <div className="up-scene" aria-hidden="true">
          {show(bitsShown, 1) && (
            <div className="balloons">
              <span className="balloon red" />
              <span className="balloon gold" />
              <span className="balloon blue" />
              <span className="balloon green" />
            </div>
          )}
          {show(bitsShown, 2) && (
            <div className="lifted-house">
              <span className="roof" />
              <span className="walls" />
            </div>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'home-alone') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && (
            <svg viewBox="0 0 100 90" className="rebus-icon" aria-hidden="true">
              <polygon points="10,42 50,10 90,42" fill="#b5523a" />
              <rect x="22" y="42" width="56" height="40" fill="#f4e2c4" stroke="#1c140c" strokeWidth="4" />
            </svg>
          )}
          {show(bitsShown, 2) && <span className="rebus-word">ALONE</span>}
        </div>
      </Board>
    )
  }

  if (id === 'let-it-go') {
    return (
      <Board>
        <div className="rebus-col">
          {show(bitsShown, 1) && <span className="rebus-word">LET IT</span>}
          {show(bitsShown, 2) && <span className="falling">GO</span>}
        </div>
      </Board>
    )
  }

  if (id === 'yellow-sub') {
    return (
      <Board>
        <div className="rebus-col">
          {show(bitsShown, 1) && <span className="rebus-word">YELLOW</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 160 70" className="rebus-icon wide" aria-hidden="true">
              <ellipse cx="80" cy="40" rx="62" ry="20" fill="#f0b429" stroke="#1c140c" strokeWidth="4" />
              <rect x="72" y="10" width="16" height="16" fill="#d6a21e" stroke="#1c140c" strokeWidth="3" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'twinkle') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="star">★</span>}
          {show(bitsShown, 2) && <span className="star">★</span>}
          {show(bitsShown, 2) && <span className="rebus-word small">little star</span>}
        </div>
      </Board>
    )
  }

  if (id === 'paris') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">PAIR</span>}
          {show(bitsShown, 2) && <span className="rebus-word">IS</span>}
        </div>
      </Board>
    )
  }

  if (id === 'iceland') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word cold">ICE</span>}
          {show(bitsShown, 2) && <span className="rebus-word">LAND</span>}
        </div>
      </Board>
    )
  }

  if (id === 'hollywood') {
    return (
      <Board>
        <div className="rebus-col">
          {show(bitsShown, 1) && <span className="rebus-word">HOLLY</span>}
          {show(bitsShown, 2) && <span className="rebus-word">WOOD</span>}
        </div>
      </Board>
    )
  }

  if (id === 'egypt') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && (
            <svg viewBox="0 0 70 90" className="rebus-icon" aria-hidden="true">
              <ellipse cx="35" cy="52" rx="22" ry="28" fill="#f4efe4" stroke="#1c140c" strokeWidth="4" />
            </svg>
          )}
          {show(bitsShown, 2) && <span className="rebus-word">YPT</span>}
        </div>
      </Board>
    )
  }

  if (id === 'hot-dog') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word hot">HOT</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 110 80" className="rebus-icon" aria-hidden="true">
              <ellipse cx="48" cy="46" rx="28" ry="16" fill="#c9842a" />
              <circle cx="74" cy="36" r="14" fill="#c9842a" />
              <path d="M40 62 L36 74 M56 62 L60 74" stroke="#c9842a" strokeWidth="5" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'pancake') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">PAN</span>}
          {show(bitsShown, 2) && <span className="rebus-word">CAKE</span>}
        </div>
      </Board>
    )
  }

  if (id === 'pineapple') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">PINE</span>}
          {show(bitsShown, 2) && <span className="rebus-word">APPLE</span>}
        </div>
      </Board>
    )
  }

  if (id === 'ice-cream') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word cold">ICE</span>}
          {show(bitsShown, 2) && <span className="rebus-word">CREAM</span>}
        </div>
      </Board>
    )
  }

  if (id === 'sunglasses') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word hot">SUN</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 120 50" className="rebus-icon wide" aria-hidden="true">
              <rect x="8" y="12" width="40" height="26" rx="8" fill="#1c140c" />
              <rect x="72" y="12" width="40" height="26" rx="8" fill="#1c140c" />
              <path d="M48 24 H72" stroke="#1c140c" strokeWidth="4" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'football') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">FOOT</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 70 70" className="rebus-icon" aria-hidden="true">
              <circle cx="35" cy="35" r="26" fill="#fff" stroke="#1c140c" strokeWidth="4" />
              <polygon points="35,20 46,28 42,42 28,42 24,28" fill="#1c140c" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'rainbow') {
    return (
      <Board>
        <div className="rebus-col">
          {show(bitsShown, 1) && <span className="rebus-word cold">RAIN</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 140 70" className="rebus-icon wide" aria-hidden="true">
              <path d="M16 60 A54 54 0 0 1 124 60" fill="none" stroke="#e85d4c" strokeWidth="8" />
              <path d="M28 60 A42 42 0 0 1 112 60" fill="none" stroke="#f0b429" strokeWidth="8" />
              <path d="M40 60 A30 30 0 0 1 100 60" fill="none" stroke="#3f9d6a" strokeWidth="8" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  if (id === 'piece-cake') {
    return (
      <Board>
        <div className="rebus-row">
          {show(bitsShown, 1) && <span className="rebus-word">PIECE</span>}
          {show(bitsShown, 2) && (
            <svg viewBox="0 0 110 80" className="rebus-icon" aria-hidden="true">
              <path d="M18 58 L55 16 L92 58 Z" fill="#f4efe4" stroke="#1c140c" strokeWidth="4" />
              <path d="M30 48 H80" stroke="#e85d4c" strokeWidth="6" />
            </svg>
          )}
        </div>
      </Board>
    )
  }

  return (
    <Board>
      <div className="rebus-row">
        {show(bitsShown, 1) && (
          <svg viewBox="0 0 80 80" className="rebus-icon" aria-hidden="true">
            <circle cx="40" cy="42" r="26" fill="#fff6d8" stroke="#1c140c" strokeWidth="4" />
            <path d="M40 42 V26 M40 42 L54 48" stroke="#1c140c" strokeWidth="4" />
          </svg>
        )}
        {show(bitsShown, 2) && <span className="rebus-word">FLIES</span>}
      </div>
    </Board>
  )
}
