import type { ReactNode } from 'react'
import { Eyebrow } from '../atoms/Eyebrow'
import { DisplayHeading } from '../atoms/DisplayHeading'
import { ImagePlaceholder } from '../atoms/ImagePlaceholder'

type Props = {
  eyebrow: string
  title: ReactNode
  description: string
  actions: ReactNode
  imageLabel: string
  visibleImageLabel?: string
}

export function HeroSection({ eyebrow, title, description, actions, imageLabel, visibleImageLabel }: Props) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <DisplayHeading>{title}</DisplayHeading>
        <p className="lead">{description}</p>
        <div className="actions">{actions}</div>
      </div>
      <ImagePlaceholder label={imageLabel} visibleLabel={visibleImageLabel} />
    </section>
  )
}
