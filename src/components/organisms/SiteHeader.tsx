import { Link, NavLink } from 'react-router-dom'

const navClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' is-active' : ''}`

export function SiteHeader() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark" aria-hidden="true">TKS</span>
        <span className="brand-name">Thiago Kasper de Souza <span>/ portfólio</span></span>
      </Link>
      <nav className="nav" aria-label="Navegação principal">
        <NavLink end to="/" className={navClass}>Sobre</NavLink>
        <NavLink to="/projetos" className={navClass}>Projetos</NavLink>
        <NavLink to="/contato" className={navClass}>Contato</NavLink>
      </nav>
    </header>
  )
}
