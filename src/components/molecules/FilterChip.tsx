type Props = {
  label: string
  active: boolean
  onClick: () => void
}

export function FilterChip({ label, active, onClick }: Props) {
  return (
    <button
      type="button"
      className={`chip chip-button${active ? ' is-active' : ''}`}
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
