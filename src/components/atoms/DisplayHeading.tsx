import type { PropsWithChildren } from 'react'

export function DisplayHeading({ children }: PropsWithChildren) {
  return <h1 className="h1">{children}</h1>
}
