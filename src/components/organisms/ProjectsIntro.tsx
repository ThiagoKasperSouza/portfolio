import type { ReactNode } from 'react'
import { Eyebrow } from '../atoms/Eyebrow'
import { DisplayHeading } from '../atoms/DisplayHeading'

type Props = {
  eyebrow: string
  title: ReactNode
  description: string
  count: number
  total: number
}

export function ProjectsIntro({ eyebrow, title, description, count, total }: Props) {
  return (
    <div className="projects-head">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <DisplayHeading>{title}</DisplayHeading>
        <p className="lead">{description}</p>
      </div>
      <span className="small">Exibindo {count} de {total} projetos</span>
    </div>
  )
}
