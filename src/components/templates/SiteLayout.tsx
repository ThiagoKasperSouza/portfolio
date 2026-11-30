import { Outlet } from 'react-router-dom'
import { SiteHeader } from '../organisms/SiteHeader'
import { SiteFooter } from '../organisms/SiteFooter'

export function SiteLayout() {
  return (
    <div className="app">
      <SiteHeader />
      <main className="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
