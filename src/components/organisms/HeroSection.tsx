import type { ReactNode } from 'react'
import { Eyebrow } from '../atoms/Eyebrow'
import { DisplayHeading } from '../atoms/DisplayHeading'
import { PortraitImage } from '../atoms/PortraitImage'

type Props = {
  eyebrow: string
  title: ReactNode
  description: string
  actions: ReactNode
  imageSrc: string
  imageAlt: string
}

export function HeroSection({ eyebrow, title, description, actions, imageSrc, imageAlt }: Props) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <DisplayHeading>{title}</DisplayHeading>
        <p className="lead">{description}</p>
        <div className="actions">{actions}</div>
      </div>
      <PortraitImage src={imageSrc} alt={imageAlt} />
    </section>
  )
}
