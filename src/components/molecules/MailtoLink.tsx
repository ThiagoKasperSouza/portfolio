import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{
  email: string
  subject?: string
  body?: string
}>

export function MailtoLink({ email, subject = '', body = '', children }: Props) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString()

  return (
    <a className="btn btn-primary" href={`mailto:${email}${query ? `?${query}` : ''}`}>
      {children}
    </a>
  )
}
