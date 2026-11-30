import type { PropsWithChildren } from 'react'

export function CardHeading({ children }: PropsWithChildren) {
  return <h2 className="h3">{children}</h2>
}
