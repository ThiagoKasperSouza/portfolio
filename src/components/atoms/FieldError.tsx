import type { PropsWithChildren } from 'react'

export function FieldError({ id, children }: PropsWithChildren<{ id: string }>) {
  return <span className="field-error" id={id}>{children}</span>
}
