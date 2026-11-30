import type { PropsWithChildren } from 'react'

export function Accent({ children }: PropsWithChildren) {
  return <span className="accent-text">{children}</span>
}
