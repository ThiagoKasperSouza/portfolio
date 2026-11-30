import type { PropsWithChildren } from 'react'

export function SectionLabel({ children }: PropsWithChildren) {
  return <p className="section-label">{children}</p>
}
