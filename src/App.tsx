import { BrowserRouter, Link, NavLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Sobre } from './pages/Sobre'
import { Projetos } from './pages/Projetos'
import { Contato } from './pages/Contato'

function AppShell() {
  return (
    <div className="app">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">SN</span>
          <span className="brand-name">[Seu nome] <span>/ portfólio</span></span>
        </Link>
        <nav className="nav" aria-label="Navegação principal">
          <NavLink end to="/" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Sobre</NavLink>
          <NavLink to="/projetos" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Projetos</NavLink>
          <NavLink to="/contato" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Contato</NavLink>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <span>© 2026 [Seu nome]</span>
        <span>Portfólio · v0.1</span>
      </footer>
    </div>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Sobre />} />
        <Route path="projetos" element={<Projetos />} />
        <Route path="contato" element={<Contato />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
