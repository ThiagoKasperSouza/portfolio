type Props = {
  label: string
  variant?: 'photo' | 'card'
  visibleLabel?: string
}

export function ImagePlaceholder({ label, variant = 'photo', visibleLabel }: Props) {
  const className = variant === 'card' ? 'card-image' : 'photo-placeholder'
  return (
    <div className={className} role="img" aria-label={label}>
      <span>{visibleLabel ?? label}</span>
    </div>
  )
}
