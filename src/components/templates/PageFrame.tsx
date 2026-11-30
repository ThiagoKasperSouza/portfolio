import type { PropsWithChildren } from 'react'

export function PageFrame({ className, children }: PropsWithChildren<{ className: string }>) {
  return <div className={`page ${className}`}>{children}</div>
}
