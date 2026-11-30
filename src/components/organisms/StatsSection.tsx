import { StatItem } from '../molecules/StatItem'

type Props = {
  items: Array<{ value: string; label: string }>
}

export function StatsSection({ items }: Props) {
  return (
    <section className="stats" aria-label="Números">
      {items.map((item) => <StatItem key={item.label} value={item.value} label={item.label} />)}
    </section>
  )
}
