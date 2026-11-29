import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { filters, projects, type Filter } from '../data/projects'

export function Projetos() {
  const [activeFilter, setActiveFilter] = useState<Filter>('Todos')

  const visibleProjects = useMemo(
    () => activeFilter === 'Todos' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <div className="page page-projetos">
      <div className="projects-head">
        <div>
          <p className="eyebrow">02 — Portfólio</p>
          <h1 className="h1">Meus <span className="accent-text">projetos.</span></h1>
          <p className="lead">Cada ideia aparece com uma imagem de capa, uma descrição curta e os artefatos que a acompanham.</p>
        </div>
        <span className="small">Exibindo {visibleProjects.length} de {projects.length} projetos</span>
      </div>

      <div className="filter-bar">
        <div className="chips" role="group" aria-label="Filtrar projetos">
          {filters.map((filter) => (
            <button
              className={`chip chip-button${activeFilter === filter ? ' is-active' : ''}`}
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="small">Ordenar: mais recentes ▾</span>
      </div>

      <ul className="card-grid" aria-label="Lista de projetos">
        {visibleProjects.map((project) => (
          <li className="card" key={project.id}>
            <div className="card-image" role="img" aria-label={`Imagem do projeto ${project.name}`}>
              <span>Imagem do projeto</span>
            </div>
            <div className="card-body">
              <p className="card-tag">{project.tag}</p>
              <h2 className="h3">{project.name}</h2>
              <p className="card-desc">{project.description}</p>
              <div className="artifacts">
                <p className="artifacts-title">Artefatos</p>
                <ul className="chips" aria-label={`Artefatos de ${project.name}`}>
                  {project.artifacts.map((artifact) => <li className="chip chip-file" key={artifact}>{artifact}</li>)}
                </ul>
              </div>
            </div>
            <div className="card-foot">
              <span className="small">{project.year} · {project.role}</span>
              <Link className="link" to="/contato">Ver detalhes →</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
