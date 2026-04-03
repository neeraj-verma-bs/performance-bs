import { Outlet, Navigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { NavLink } from 'react-router'
import { useState, useEffect } from 'react'
import { getDirectReports } from '../../../services/api'

export default function AppShell() {
  const { currentUser, logout } = useAuth()
  const basePath = useBasePath()
  const [hasReports, setHasReports] = useState(false)

  useEffect(() => {
    if (currentUser && currentUser.role !== 'admin') {
      getDirectReports(currentUser.id).then((r) => setHasReports(r.length > 0))
    }
  }, [currentUser])

  if (!currentUser) return <Navigate to={`${basePath}/login`} replace />

  const isAdmin = currentUser.role === 'admin'

  const navLink = ({ isActive }) =>
    `px-4 py-1.5 text-sm font-medium transition ${isActive ? 'text-teal-700 border-b-2 border-teal-700' : 'text-gray-400 hover:text-gray-700'}`

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Horizontal top nav */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <a href={`${basePath}/login`} className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold italic text-stone-900" style={{ fontFamily: "'Instrument Serif', serif" }}>BigStep</span>
            </a>
            <nav className="flex items-center gap-1">
              {isAdmin && <NavLink to={`${basePath}/admin/objectives`} className={navLink}>Objectives</NavLink>}
              {!isAdmin && <NavLink to={`${basePath}/employee/${currentUser.id}/review`} className={navLink}>My Review</NavLink>}
              {hasReports && <NavLink to={`${basePath}/team`} className={navLink}>Team</NavLink>}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs font-semibold text-stone-700">{currentUser.name}</div>
              <div className="text-[10px] text-stone-400">{currentUser.title}</div>
            </div>
            <img src={currentUser.avatarUrl} alt="" className="h-8 w-8 rounded-full" />
            <button onClick={() => { logout(); window.location.href = `${basePath}/login` }}
              className="text-[11px] font-medium text-stone-400 hover:text-stone-700">Logout</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
