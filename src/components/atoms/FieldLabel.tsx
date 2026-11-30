import type { PropsWithChildren } from 'react'

export function FieldLabel({ htmlFor, children }: PropsWithChildren<{ htmlFor: string }>) {
  return <label htmlFor={htmlFor}>{children}</label>
}
