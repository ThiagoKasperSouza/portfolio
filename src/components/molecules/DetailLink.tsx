import { Link } from 'react-router-dom'

export function DetailLink({ to = '/contato' }: { to?: string }) {
  return <Link className="link" to={to}>Ver detalhes →</Link>
}
