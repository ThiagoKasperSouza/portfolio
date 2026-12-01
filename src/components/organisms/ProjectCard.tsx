import type { Project } from '../../data/projects'
import { CardHeading } from '../atoms/CardHeading'
import { ImagePlaceholder } from '../atoms/ImagePlaceholder'
import { ArtifactList } from '../molecules/ArtifactList'
import { DetailLink } from '../molecules/DetailLink'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="card">
      <ImagePlaceholder
        variant="card"
        label={`Imagem do projeto ${project.name}`}
        visibleLabel="Imagem do projeto"
      />
      <div className="card-body">
        <p className="card-tag">{project.tag}</p>
        <CardHeading>{project.name}</CardHeading>
        <p className="card-desc">{project.description}</p>
        <div className="artifacts">
          <p className="artifacts-title">Artefatos</p>
          <ArtifactList projectName={project.name} artifacts={project.artifacts} />
        </div>
      </div>
      <div className="card-foot">
        <span className="small">{project.year} · {project.role}</span>
        {project.repositoryUrl ? (
          <a className="small" href={project.repositoryUrl} target="_blank" rel="noreferrer">
            Repositório →
          </a>
        ) : (
          <DetailLink />
        )}
      </div>
    </li>
  )
}
