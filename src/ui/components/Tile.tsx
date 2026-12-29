// A quarter of the motif, turned four times: an azulejo star that also reads as an embroidered one.
const MOTIFS = [
  (a: string, b: string) => (<><path d="M0 0L18 7L7 18Z" fill={a} /><path d="M32 32V16L22 22L16 32Z" fill={b} /><path d="M32 0Q18 14 0 32" fill="none" stroke={a} stroke-width="2.5" /></>),
  (a: string, b: string) => (<><path d="M0 0H14A14 14 0 0 1 0 14Z" fill={b} /><path d="M32 6L26 26L6 32L18 18Z" fill={a} /></>),
  (a: string, b: string) => (<><path d="M32 32L32 12L24 18L18 24L12 32Z" fill={a} /><path d="M0 22A22 22 0 0 0 22 0" fill="none" stroke={a} stroke-width="3" /><circle cx="8" cy="8" r="4" fill={b} /></>),
  (a: string, b: string) => (<><path d="M0 0L32 12V20L20 32H12Z" fill={a} /><path d="M32 32L25 24L24 25Z M32 32H22L27 27L32 22Z" fill={b} /></>),
  (a: string, b: string) => (<><path d="M32 0C32 18 18 32 0 32C10 26 26 10 32 0Z" fill={a} /><path d="M0 0L12 3L3 12Z" fill={b} /><path d="M32 32L32 24L24 32Z" fill={b} /></>),
]
const QUARTERS = [0, 90, 180, 270]

/** `painted` runs from 0 (bare glaze) to 1 (finished) and fills the tile from the bottom. */
export function Tile({ id, painted }: { id: number; painted: number }) {
  const motif = MOTIFS[Math.floor((id - 1) / 5) % 5]!
  const draw = (a: string, b: string) => QUARTERS.map(r => <g key={r} transform={`rotate(${r} 32 32)`}>{motif(a, b)}</g>)
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      {painted < 1 && draw('var(--line)', 'var(--line)')}
      {painted > 0 && (
        <>
          <clipPath id={`tile-${id}`}><rect y={64 * (1 - painted)} width="64" height="64" /></clipPath>
          <g clip-path={`url(#tile-${id})`}>{draw('var(--cobalt)', 'var(--ochre)')}</g>
        </>
      )}
    </svg>
  )
}
