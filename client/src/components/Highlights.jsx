import { useId, useState } from 'react'

const SHOWN = 3

/* The first few points, and the rest one click away. Print shows them all. */
export default function Highlights({ items }) {
  const [isOpen, setIsOpen] = useState(false)
  const listId = useId()
  if (items.length === 0) return null

  // Folding away a single point saves nothing, so only fold two or more.
  const foldable = items.length - SHOWN >= 2
  const folded = foldable ? items.length - SHOWN : 0

  return (
    <>
      <ul className="entry__highlights" id={listId}>
        {items.map((item, index) => (
          <li key={item} className={folded && !isOpen && index >= SHOWN ? 'is-folded' : undefined}>
            {item}
          </li>
        ))}
      </ul>
      {folded > 0 && (
        <button
          type="button"
          className="entry__more"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Show fewer' : `Show ${folded} more`}
        </button>
      )}
    </>
  )
}
