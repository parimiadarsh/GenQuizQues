import { CLUE_ICONS } from '../clues/icons'
import { PICTURES } from '../data/pictures'

type Props = {
  id: string
  bitsShown: number
}

export function PictureBoard({ id, bitsShown }: Props) {
  const item = PICTURES.find((picture) => picture.id === id)
  if (!item) return null
  const parts = item.parts.slice(0, Math.max(bitsShown, 0))

  return (
    <div className="rebus">
      <div className="rebus-row">
        {parts.map((part, index) => (
          <span className="rebus-piece" key={`${item.id}-${index}`}>
            {index > 0 && <span className="rebus-plus">+</span>}
            {'image' in part && part.image ? (
              <span
                className="rebus-pic"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: CLUE_ICONS[part.image] ?? '' }}
              />
            ) : (
              <span className="rebus-word">{part.text}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
