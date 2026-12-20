import type { ReactNode } from 'react'

type Props = {
  scene: string
  stage: number
}

function Frame({ children, sky = '#8ec8e8' }: { children: ReactNode; sky?: string }) {
  return (
    <svg viewBox="0 0 400 260" className="charade-svg" role="img" aria-label="Charade still">
      <rect width="400" height="260" rx="18" fill={sky} />
      {children}
    </svg>
  )
}

export function CharadeArt({ scene, stage }: Props) {
  const step = Math.min(3, Math.max(1, stage))

  if (scene === 'birthday') {
    return (
      <Frame sky="#f7c6d4">
        {step === 1 && <ellipse cx="200" cy="150" rx="70" ry="28" fill="#fff4d6" />}
        {step >= 2 && <rect x="130" y="120" width="140" height="70" rx="10" fill="#fff4d6" stroke="#1c140c" strokeWidth="4" />}
        {step >= 2 && <rect x="130" y="120" width="140" height="22" fill="#f08aa0" />}
        {step >= 3 && (
          <>
            <rect x="168" y="78" width="8" height="42" fill="#f6d453" />
            <rect x="196" y="70" width="8" height="50" fill="#7dcea0" />
            <rect x="224" y="78" width="8" height="42" fill="#6cb6e8" />
            <circle cx="172" cy="72" r="6" fill="#e85d4c" />
            <circle cx="200" cy="64" r="6" fill="#e85d4c" />
            <circle cx="228" cy="72" r="6" fill="#e85d4c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'stars') {
    return (
      <Frame sky="#1c2a4a">
        <circle cx="300" cy="58" r="22" fill="#f6d453" />
        {step >= 1 && <polygon points="90,70 98,92 122,92 103,106 110,128 90,114 70,128 77,106 58,92 82,92" fill="#f6d453" />}
        {step >= 2 && <polygon points="200,110 208,132 232,132 213,146 220,168 200,154 180,168 187,146 168,132 192,132" fill="#fff4d6" />}
        {step >= 3 && <polygon points="140,40 146,56 164,56 150,66 155,82 140,72 125,82 130,66 116,56 134,56" fill="#f6d453" />}
      </Frame>
    )
  }

  if (scene === 'bells') {
    return (
      <Frame sky="#d9ecf7">
        {step === 1 && <circle cx="200" cy="130" r="36" fill="#f6d453" stroke="#1c140c" strokeWidth="4" />}
        {step >= 2 && (
          <>
            <path d="M150 150 C150 90 250 90 250 150 Z" fill="#f6d453" stroke="#1c140c" strokeWidth="4" />
            <rect x="188" y="78" width="24" height="18" rx="4" fill="#c9842a" />
          </>
        )}
        {step >= 3 && (
          <>
            <circle cx="200" cy="158" r="8" fill="#1c140c" />
            <path d="M70 210 Q200 170 330 210" fill="none" stroke="#fff" strokeWidth="10" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'snowqueen') {
    return (
      <Frame sky="#cfe8f6">
        {step >= 1 && <polygon points="200,40 250,150 150,150" fill="#e8f6ff" stroke="#1c140c" strokeWidth="4" />}
        {step >= 2 && <rect x="168" y="150" width="64" height="50" fill="#b9ddf2" stroke="#1c140c" strokeWidth="4" />}
        {step >= 3 && (
          <>
            <circle cx="200" cy="118" r="16" fill="#f3d2b8" />
            <path d="M184 118 Q200 96 216 118" fill="#f6d453" />
            <circle cx="120" cy="70" r="4" fill="#fff" />
            <circle cx="280" cy="90" r="5" fill="#fff" />
            <circle cx="90" cy="160" r="4" fill="#fff" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'submarine') {
    return (
      <Frame sky="#1f6f8b">
        {step === 1 && <ellipse cx="200" cy="140" rx="80" ry="28" fill="#f6d453" />}
        {step >= 2 && (
          <>
            <ellipse cx="200" cy="145" rx="110" ry="36" fill="#f6d453" stroke="#1c140c" strokeWidth="4" />
            <rect x="188" y="88" width="24" height="28" fill="#e0b423" stroke="#1c140c" strokeWidth="3" />
          </>
        )}
        {step >= 3 && (
          <>
            <circle cx="160" cy="145" r="10" fill="#1c140c" />
            <circle cx="200" cy="145" r="10" fill="#1c140c" />
            <circle cx="240" cy="145" r="10" fill="#1c140c" />
            <circle cx="80" cy="70" r="8" fill="#bfe7f5" />
            <circle cx="320" cy="190" r="6" fill="#bfe7f5" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'rainbow') {
    return (
      <Frame sky="#9fd0ef">
        {step >= 1 && <path d="M60 200 A140 140 0 0 1 340 200" fill="none" stroke="#e85d4c" strokeWidth="14" />}
        {step >= 2 && <path d="M80 200 A120 120 0 0 1 320 200" fill="none" stroke="#f6d453" strokeWidth="14" />}
        {step >= 3 && (
          <>
            <path d="M100 200 A100 100 0 0 1 300 200" fill="none" stroke="#3f9d6a" strokeWidth="14" />
            <ellipse cx="90" cy="200" rx="36" ry="18" fill="#fff" />
            <ellipse cx="310" cy="200" rx="36" ry="18" fill="#fff" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'yesterday') {
    return (
      <Frame sky="#f3e0c4">
        {step >= 1 && <rect x="140" y="60" width="120" height="140" rx="8" fill="#fff" stroke="#1c140c" strokeWidth="4" />}
        {step >= 2 && <rect x="140" y="60" width="120" height="32" fill="#e85d4c" />}
        {step >= 3 && (
          <>
            <text x="200" y="150" textAnchor="middle" fontSize="42" fontFamily="Georgia, serif" fill="#1c140c">31</text>
            <path d="M250 190 L290 170" stroke="#1c140c" strokeWidth="6" />
            <polygon points="286,158 304,168 284,180" fill="#1c140c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'hello') {
    return (
      <Frame sky="#f6d9a8">
        {step === 1 && <rect x="160" y="70" width="80" height="130" rx="16" fill="#1c140c" />}
        {step >= 2 && (
          <>
            <rect x="155" y="60" width="90" height="150" rx="18" fill="#243044" stroke="#1c140c" strokeWidth="4" />
            <rect x="168" y="78" width="64" height="100" rx="6" fill="#d7eef8" />
          </>
        )}
        {step >= 3 && (
          <>
            <path d="M250 90 Q290 110 250 140" fill="none" stroke="#1c140c" strokeWidth="5" />
            <path d="M262 78 Q316 110 262 152" fill="none" stroke="#1c140c" strokeWidth="5" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'shark') {
    return (
      <Frame sky="#7ec4e0">
        <rect x="0" y="170" width="400" height="90" fill="#f0d7a2" />
        {step === 1 && <polygon points="210,150 250,110 230,150" fill="#5d6b78" />}
        {step >= 2 && <path d="M80 150 Q180 90 320 150 Q180 175 80 150" fill="#6d7d8a" />}
        {step >= 3 && (
          <>
            <polygon points="200,118 228,78 214,122" fill="#5d6b78" />
            <circle cx="118" cy="142" r="5" fill="#1c140c" />
            <circle cx="300" cy="200" r="10" fill="#e85d4c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'ship') {
    return (
      <Frame sky="#8eb9d6">
        <rect x="0" y="180" width="400" height="80" fill="#2f6f96" />
        {step === 1 && <polygon points="120,180 280,180 250,140 150,140" fill="#f4f0e6" />}
        {step >= 2 && (
          <>
            <polygon points="90,185 320,185 290,130 120,130" fill="#f7f3ea" stroke="#1c140c" strokeWidth="4" />
            <rect x="175" y="88" width="18" height="42" fill="#c45c4a" />
          </>
        )}
        {step >= 3 && <polygon points="300,200 360,150 380,200" fill="#eef6fb" stroke="#1c140c" strokeWidth="3" />}
      </Frame>
    )
  }

  if (scene === 'lion') {
    return (
      <Frame sky="#f0c27a">
        {step === 1 && <circle cx="200" cy="120" r="40" fill="#c9842a" />}
        {step >= 2 && (
          <>
            <ellipse cx="200" cy="200" rx="90" ry="28" fill="#b8753a" />
            <circle cx="200" cy="124" r="62" fill="#a86b28" />
            <circle cx="200" cy="124" r="40" fill="#e0a04a" stroke="#1c140c" strokeWidth="4" />
          </>
        )}
        {step >= 3 && (
          <>
            <circle cx="184" cy="118" r="5" fill="#1c140c" />
            <circle cx="216" cy="118" r="5" fill="#1c140c" />
            <path d="M188 140 Q200 150 212 140" fill="none" stroke="#1c140c" strokeWidth="3" />
            <polygon points="168,150 200,168 232,150 200,188" fill="#8a5a32" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'toys') {
    return (
      <Frame sky="#f7e2b8">
        {step === 1 && <rect x="170" y="100" width="60" height="70" rx="8" fill="#d96b4f" />}
        {step >= 2 && (
          <>
            <rect x="110" y="110" width="70" height="80" rx="10" fill="#5b8def" stroke="#1c140c" strokeWidth="4" />
            <circle cx="250" cy="150" r="36" fill="#f6d453" stroke="#1c140c" strokeWidth="4" />
          </>
        )}
        {step >= 3 && (
          <>
            <circle cx="128" cy="140" r="5" fill="#1c140c" />
            <circle cx="158" cy="140" r="5" fill="#1c140c" />
            <circle cx="238" cy="144" r="5" fill="#1c140c" />
            <circle cx="262" cy="144" r="5" fill="#1c140c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'frozen') {
    return (
      <Frame sky="#d5eef8">
        {step >= 1 && <polygon points="80,200 140,80 200,200" fill="#eef8fd" stroke="#1c140c" strokeWidth="3" />}
        {step >= 2 && <polygon points="170,200 250,50 330,200" fill="#f7fcff" stroke="#1c140c" strokeWidth="3" />}
        {step >= 3 && (
          <>
            <rect x="232" y="150" width="36" height="50" fill="#9ec9e0" />
            <circle cx="120" cy="70" r="4" fill="#fff" />
            <circle cx="300" cy="90" r="5" fill="#fff" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'cars') {
    return (
      <Frame sky="#f3d2a2">
        <rect x="0" y="180" width="400" height="80" fill="#6b6b6b" />
        {step === 1 && <rect x="140" y="140" width="120" height="36" rx="10" fill="#d64545" />}
        {step >= 2 && (
          <>
            <rect x="110" y="120" width="180" height="50" rx="16" fill="#d64545" stroke="#1c140c" strokeWidth="4" />
            <circle cx="150" cy="172" r="16" fill="#1c140c" />
            <circle cx="250" cy="172" r="16" fill="#1c140c" />
          </>
        )}
        {step >= 3 && (
          <>
            <circle cx="160" cy="140" r="8" fill="#fff" />
            <circle cx="240" cy="140" r="8" fill="#fff" />
            <circle cx="162" cy="141" r="3" fill="#1c140c" />
            <circle cx="242" cy="141" r="3" fill="#1c140c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'alone') {
    return (
      <Frame sky="#9eb7d4">
        {step >= 1 && <rect x="120" y="110" width="160" height="100" fill="#f4e2c4" stroke="#1c140c" strokeWidth="4" />}
        {step >= 2 && <polygon points="100,110 200,40 300,110" fill="#b5523a" stroke="#1c140c" strokeWidth="4" />}
        {step >= 3 && (
          <>
            <rect x="185" y="150" width="30" height="60" fill="#6b4226" />
            <circle cx="200" cy="145" r="12" fill="#f3d2b8" />
            <rect x="250" y="70" width="18" height="28" fill="#2f8f5b" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'up') {
    return (
      <Frame sky="#8ec8e8">
        {step === 1 && <circle cx="150" cy="70" r="16" fill="#e85d4c" />}
        {step >= 2 && (
          <>
            <circle cx="140" cy="64" r="18" fill="#e85d4c" />
            <circle cx="180" cy="50" r="18" fill="#f6d453" />
            <circle cx="220" cy="66" r="18" fill="#5b8def" />
            <circle cx="260" cy="52" r="18" fill="#3f9d6a" />
          </>
        )}
        {step >= 3 && (
          <>
            <rect x="160" y="140" width="90" height="60" fill="#f4e2c4" stroke="#1c140c" strokeWidth="4" />
            <polygon points="150,140 205,100 260,140" fill="#b5523a" />
            <line x1="150" y1="80" x2="175" y2="140" stroke="#1c140c" strokeWidth="2" />
            <line x1="250" y1="80" x2="230" y2="140" stroke="#1c140c" strokeWidth="2" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'clownfish') {
    return (
      <Frame sky="#1f7a8c">
        {step === 1 && <ellipse cx="200" cy="140" rx="40" ry="22" fill="#f08a24" />}
        {step >= 2 && (
          <>
            <ellipse cx="200" cy="140" rx="70" ry="34" fill="#f08a24" stroke="#1c140c" strokeWidth="4" />
            <polygon points="268,140 310,118 310,162" fill="#f08a24" stroke="#1c140c" strokeWidth="3" />
          </>
        )}
        {step >= 3 && (
          <>
            <rect x="168" y="112" width="14" height="56" fill="#fff" />
            <rect x="214" y="112" width="14" height="56" fill="#fff" />
            <circle cx="156" cy="132" r="5" fill="#1c140c" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'wizard') {
    return (
      <Frame sky="#c9b7e8">
        {step === 1 && (
          <>
            <circle cx="176" cy="120" r="16" fill="none" stroke="#1c140c" strokeWidth="4" />
            <circle cx="224" cy="120" r="16" fill="none" stroke="#1c140c" strokeWidth="4" />
          </>
        )}
        {step >= 2 && (
          <>
            <circle cx="200" cy="120" r="36" fill="#f3d2b8" stroke="#1c140c" strokeWidth="4" />
            <circle cx="176" cy="120" r="16" fill="none" stroke="#1c140c" strokeWidth="4" />
            <circle cx="224" cy="120" r="16" fill="none" stroke="#1c140c" strokeWidth="4" />
          </>
        )}
        {step >= 3 && (
          <>
            <path d="M196 86 L204 104 L192 104" fill="#1c140c" />
            <polygon points="70,200 110,90 150,200" fill="#6d5a8a" />
            <polygon points="250,200 300,70 350,200" fill="#6d5a8a" />
            <path d="M250 60 L270 90 L246 84 L268 112" fill="none" stroke="#f6d453" strokeWidth="4" />
          </>
        )}
      </Frame>
    )
  }

  if (scene === 'oz') {
    return (
      <Frame sky="#8ec8e8">
        {step >= 1 && <rect x="0" y="170" width="400" height="90" fill="#f6d453" />}
        {step >= 2 && <path d="M40 260 L180 170 L220 170 L80 260" fill="#e0b423" />}
        {step >= 3 && (
          <>
            <circle cx="150" cy="140" r="16" fill="#f3d2b8" />
            <rect x="138" y="156" width="24" height="30" fill="#5b8def" />
            <ellipse cx="210" cy="175" rx="18" ry="10" fill="#8a5a32" />
            <circle cx="228" cy="168" r="8" fill="#8a5a32" />
          </>
        )}
      </Frame>
    )
  }

  return (
    <Frame sky="#d7c4a3">
      {step >= 1 && <ellipse cx="200" cy="170" rx="70" ry="24" fill="#6f8f4e" />}
      {step >= 2 && (
        <>
          <path d="M120 160 Q160 70 250 120" fill="none" stroke="#4f6d38" strokeWidth="16" />
          <circle cx="258" cy="112" r="16" fill="#4f6d38" />
        </>
      )}
      {step >= 3 && (
        <>
          <circle cx="266" cy="108" r="3" fill="#1c140c" />
          <rect x="40" y="200" width="18" height="30" fill="#8a5a32" />
          <rect x="330" y="196" width="18" height="34" fill="#8a5a32" />
        </>
      )}
    </Frame>
  )
}
