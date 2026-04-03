import { useState, useEffect } from 'react'
import { Outlet, Navigate, NavLink } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'
import { getDirectReports } from '../../../services/api'

export default function AppShell() {
  const { currentUser, logout } = useAuth()
  const { activeCycle } = useReviewCycle()
  const basePath = useBasePath()
  const [hasReports, setHasReports] = useState(false)

  useEffect(() => {
    if (currentUser && currentUser.role !== 'admin') {
      getDirectReports(currentUser.id).then((r) => setHasReports(r.length > 0))
    }
  }, [currentUser])

  if (!currentUser) return <Navigate to={`${basePath}/login`} replace />

  const isAdmin = currentUser.role === 'admin'

  const linkClass = ({ isActive }) =>
    `px-4 py-2 text-sm font-semibold rounded-lg transition ${
      isActive ? 'bg-emerald-700 text-white' : 'text-gray-500 hover:text-emerald-700 hover:bg-emerald-50'
    }`

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Sora, sans-serif', background: '#fafaf8' }}>
      {/* Compact top nav */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-green-500 text-xs font-bold text-white">B</div>
              <span className="text-sm font-bold text-gray-900">BigStep</span>
            </div>
            <nav className="flex items-center gap-1">
              {isAdmin && <NavLink to={`${basePath}/admin/objectives`} className={linkClass}>Objectives</NavLink>}
              {!isAdmin && <NavLink to={`${basePath}/employee/${currentUser.id}/review`} className={linkClass}>My Review</NavLink>}
              {hasReports && <NavLink to={`${basePath}/team`} className={linkClass}>My Team</NavLink>}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {activeCycle && (
              <span className="rounded-lg bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                {activeCycle.label}
              </span>
            )}
            <div className="flex items-center gap-2.5">
              <div className="text-right">
                <div className="text-xs font-semibold text-gray-700">{currentUser.name}</div>
                <div className="text-[10px] text-gray-400">{currentUser.title}</div>
              </div>
              <img src={currentUser.avatarUrl} alt="" className="h-8 w-8 rounded-lg" />
            </div>
            <button onClick={() => { logout(); window.location.href = `${basePath}/login` }}
              className="text-[11px] font-medium text-gray-400 hover:text-gray-700">Logout</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-6">
        <Outlet />
      </main>
    </div>
  )
}
