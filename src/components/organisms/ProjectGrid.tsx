import type { Project } from '../../data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="card-grid" aria-label="Lista de projetos">
      {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
    </ul>
  )
}
