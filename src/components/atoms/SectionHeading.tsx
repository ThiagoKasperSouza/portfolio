import type { PropsWithChildren } from 'react'

export function SectionHeading({ children }: PropsWithChildren) {
  return <h2 className="h2">{children}</h2>
}
