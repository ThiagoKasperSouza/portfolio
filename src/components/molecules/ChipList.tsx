import type { PropsWithChildren } from 'react'

export function ChipList({ label, children }: PropsWithChildren<{ label?: string }>) {
  return <ul className="chips" aria-label={label}>{children}</ul>
}
