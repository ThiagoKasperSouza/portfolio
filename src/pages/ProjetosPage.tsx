import { useMemo, useState } from 'react'
import { Accent } from '../components/atoms/Accent'
import { FilterBar } from '../components/organisms/FilterBar'
import { ProjectGrid } from '../components/organisms/ProjectGrid'
import { ProjectsIntro } from '../components/organisms/ProjectsIntro'
import { PageFrame } from '../components/templates/PageFrame'
import { filters, projects, type Filter } from '../data/projects'

export function ProjetosPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('Todos')

  const visibleProjects = useMemo(
    () => activeFilter === 'Todos' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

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
      <ProjectGrid projects={visibleProjects} />
    </PageFrame>
  )
}
