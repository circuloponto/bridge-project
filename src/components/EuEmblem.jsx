import { useId } from 'react'

const STAR_POSITIONS = [
  [22.5, 5],
  [27.5, 6.34],
  [31.16, 10],
  [32.5, 15],
  [31.16, 20],
  [27.5, 23.66],
  [22.5, 25],
  [17.5, 23.66],
  [13.84, 20],
  [12.5, 15],
  [13.84, 10],
  [17.5, 6.34],
]

/**
 * European Union emblem — 12 gold stars on a blue field.
 * Proportions follow the official spec (flag 3:2, star circle radius = h/3,
 * star radius = h/9). Decorative by default; pass a title for semantics.
 */
export default function EuEmblem({ className, title }) {
  const starId = useId()
  return (
    <svg
      viewBox="0 0 45 30"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : 'true'}
    >
      {title && <title>{title}</title>}
      <defs>
        <path
          id={starId}
          fill="#ffcc00"
          d="M0,-3.33 L0.75,-1.03 L3.17,-1.03 L1.21,0.39 L1.96,2.69 L0,1.27 L-1.96,2.69 L-1.21,0.39 L-3.17,-1.03 L-0.75,-1.03 Z"
        />
      </defs>
      <rect width="45" height="30" fill="#003399" />
      {STAR_POSITIONS.map(([x, y]) => (
        <use key={`${x}-${y}`} href={`#${starId}`} x={x} y={y} />
      ))}
    </svg>
  )
}
