import { CLUE_ICONS, CLUE_PNGS } from '../clues/icons'
import { PICTURES } from '../data/pictures'
import type { PicturePart } from '../types'

type Props = {
  id: string
  bitsShown: number
}

function PictureMark({ part }: { part: PicturePart }) {
  if (part.image) {
    const svg = CLUE_ICONS[part.image]
    if (svg) {
      return <span className="rebus-pic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
    }
    const png = CLUE_PNGS[part.image]
    if (png) {
      return <img className="rebus-pic" src={png} alt="" />
    }
    return null
  }
  const text = part.text ?? ''
  return <span className={text.length > 8 ? 'rebus-word long' : 'rebus-word'}>{text}</span>
}

export function PictureBoard({ id, bitsShown }: Props) {
  const item = PICTURES.find((picture) => picture.id === id)
  if (!item) return null
  const parts = item.parts.slice(0, Math.max(bitsShown, 0))
  const layout = item.layout ?? 'join'

  if (layout === 'inside' && parts.length >= 2) {
    const outer = parts[0]
    const inner = parts[1]
    if (outer.text && inner.text && outer.text !== inner.text) {
      const mid = Math.ceil(outer.text.length / 2)
      return (
        <div className="rebus">
          <span className="rebus-word">
            {outer.text.slice(0, mid)}
            <span className="rebus-nested">{inner.text}</span>
            {outer.text.slice(mid)}
          </span>
        </div>
      )
    }
    return (
      <div className="rebus">
        <div className="rebus-inside">
          <span className="rebus-inside-outer">
            <PictureMark part={outer} />
          </span>
          <span className="rebus-inside-inner">
            <PictureMark part={inner} />
          </span>
        </div>
      </div>
    )
  }

  const stacked = layout === 'stack' || layout === 'over'
  const reading = layout === 'stack' ? 'Read the bottom line first.' : layout === 'over' ? 'Read the top line first.' : null

  return (
    <div className="rebus">
      <div className={stacked ? 'rebus-row rebus-stack' : 'rebus-row'}>
        {parts.map((part, index) => (
          <span className="rebus-piece" key={`${item.id}-${index}`}>
            {layout === 'join' && index > 0 && <span className="rebus-plus">+</span>}
            <PictureMark part={part} />
          </span>
        ))}
      </div>
      {reading && <p className="rebus-reading">{reading}</p>}
    </div>
  )
}
