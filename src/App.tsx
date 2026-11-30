import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/templates/SiteLayout'
import { SobrePage } from './pages/SobrePage'
import { ProjetosPage } from './pages/ProjetosPage'
import { ContatoPage } from './pages/ContatoPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<SobrePage />} />
        <Route path="projetos" element={<ProjetosPage />} />
        <Route path="contato" element={<ContatoPage />} />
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
