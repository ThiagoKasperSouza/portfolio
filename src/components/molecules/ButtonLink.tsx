import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

type Props = PropsWithChildren<{
  to: string
  variant?: 'primary' | 'ghost'
}>

export function ButtonLink({ to, variant = 'primary', children }: Props) {
  return <Link className={`btn btn-${variant}`} to={to}>{children}</Link>
}
