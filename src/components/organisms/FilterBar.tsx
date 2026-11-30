import type { Filter } from '../../data/projects'
import { FilterChip } from '../molecules/FilterChip'

type Props = {
  filters: Filter[]
  active: Filter
  onChange: (filter: Filter) => void
}

export function FilterBar({ filters, active, onChange }: Props) {
  return (
    <div className="filter-bar">
      <div className="chips" role="group" aria-label="Filtrar projetos">
        {filters.map((filter) => (
          <FilterChip key={filter} label={filter} active={active === filter} onClick={() => onChange(filter)} />
        ))}
      </div>
      <span className="small">Ordenar: mais recentes ▾</span>
    </div>
  )
}
