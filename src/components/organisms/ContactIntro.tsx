import type { ReactNode } from 'react'
import { Eyebrow } from '../atoms/Eyebrow'
import { DisplayHeading } from '../atoms/DisplayHeading'

type Props = {
  eyebrow: string
  title: ReactNode
  description: string
}

export function ContactIntro({ eyebrow, title, description }: Props) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <DisplayHeading>{title}</DisplayHeading>
      <p className="lead">{description}</p>
    </>
  )
}
