type Props = {
  value: string
  label: string
}

export function StatItem({ value, label }: Props) {
  return (
    <div className="stat">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  )
}
