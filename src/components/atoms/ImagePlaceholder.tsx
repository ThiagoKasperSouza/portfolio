type Props = {
  label: string
  variant?: 'photo' | 'card'
  visibleLabel?: string
}

const PALETTE = ['#D48D70', '#C5A88A', '#595B49', '#848477', '#BDB9AE', '#D7D4CF', '#A98662', '#8F644A']

function hashString(value: string) {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

export function ImagePlaceholder({ label, variant = 'photo', visibleLabel }: Props) {
  if (variant === 'card') {
    const index = hashString(label) % PALETTE.length
    const accent = PALETTE[index]
    const patternId = `hatch-${hashString(label).toString(36)}`

    return (
      <div className="card-image" role="img" aria-label={label}>
        <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          <defs>
            <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="16" stroke="#C5A88A" strokeWidth="1" opacity="0.16" />
            </pattern>
          </defs>
          <rect width="400" height="150" fill="#131010" />
          <rect width="400" height="150" fill={`url(#${patternId})`} />
          <circle cx="330" cy="-20" r="110" fill={accent} opacity="0.16" />
          <circle cx="20" cy="170" r="80" fill={accent} opacity="0.1" />
        </svg>
        <span>{visibleLabel ?? label}</span>
      </div>
    )
  }

  const className = 'photo-placeholder'
  return (
    <div className={className} role="img" aria-label={label}>
      <span>{visibleLabel ?? label}</span>
    </div>
  )
}
