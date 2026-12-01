import { useEffect, useMemo, useState } from 'react'
/* eslint-disable react-hooks/set-state-in-effect */
import { Accent } from '../components/atoms/Accent'
import { FilterBar } from '../components/organisms/FilterBar'
import { ProjectGrid } from '../components/organisms/ProjectGrid'
import { ProjectsIntro } from '../components/organisms/ProjectsIntro'
import { PageFrame } from '../components/templates/PageFrame'
import type { Project } from '../data/projects'
import { fetchCategories, fetchProjects, type ApiProject } from '../lib/api'

function toProject(project: ApiProject): Project {
  return {
    id: project.id,
    name: project.name,
    category: project.category.name,
    tag: project.tag,
    description: project.description,
    artifacts: project.artifacts,
    year: project.year,
    role: project.role,
    coverUrl: project.coverUrl,
    repositoryUrl: project.repositoryUrl,
  }
}

export function ProjetosPage() {
  const [activeFilter, setActiveFilter] = useState<string>('Todos')
  const [projects, setProjects] = useState<Project[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    Promise.all([fetchCategories(), fetchProjects()])
      .then(([cats, projs]) => {
        if (cancelled) return
        setCategories(['Todos', ...cats.map((category) => category.name)])
        setProjects(projs.map(toProject))
      })
      .catch((err: unknown) => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Erro ao carregar projetos.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const visibleProjects = useMemo(
    () => (activeFilter === 'Todos' ? projects : projects.filter((project) => project.category === activeFilter)),
    [activeFilter, projects],
  )

  const filters = categories.length > 0 ? categories : ['Todos']

  return (
    <PageFrame className="page-projetos">
      <ProjectsIntro
        eyebrow="02 — Portfólio"
        title={<>Meus <Accent>projetos.</Accent></>}
        description="Cada ideia aparece com uma imagem de capa, uma descrição curta e os artefatos que a acompanham."
        count={visibleProjects.length}
        total={projects.length}
      />
      <FilterBar filters={filters} active={activeFilter} onChange={setActiveFilter} />
      {loading && <p className="lead">Carregando projetos…</p>}
      {error && <p className="lead">{error}</p>}
      {!loading && !error && <ProjectGrid projects={visibleProjects} />}
    </PageFrame>
  )
}
