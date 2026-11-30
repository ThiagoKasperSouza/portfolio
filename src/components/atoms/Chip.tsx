import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{
  as?: 'span' | 'li'
  variant?: 'default' | 'file'
}>

export function Chip({ as: Tag = 'span', variant = 'default', children }: Props) {
  const className = variant === 'file' ? 'chip chip-file' : 'chip'
  return <Tag className={className}>{children}</Tag>
}
