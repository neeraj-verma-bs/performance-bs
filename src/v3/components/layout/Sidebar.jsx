import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { getDirectReports } from '../../../services/api'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'

export default function Sidebar() {
  const { currentUser, logout } = useAuth()
  const { activeCycle } = useReviewCycle()
  const basePath = useBasePath()
  const navigate = useNavigate()
  const [hasReports, setHasReports] = useState(false)

  useEffect(() => {
    if (currentUser && currentUser.role !== 'admin') {
      getDirectReports(currentUser.id).then((r) => setHasReports(r.length > 0))
    }
  }, [currentUser])

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
      isActive
        ? 'bg-white/70 text-indigo-700 shadow-sm backdrop-blur-sm'
        : 'text-gray-500 hover:bg-white/40 hover:text-gray-700'
    }`

  const isAdmin = currentUser?.role === 'admin'

  return (
    <aside className="fixed left-4 top-4 bottom-4 z-20 flex w-64 flex-col rounded-3xl bg-white/60 p-4 shadow-xl shadow-indigo-100/50 backdrop-blur-xl ring-1 ring-white/80">
      {/* Brand */}
      <div className="mb-6 px-3 pt-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-200">
            <span className="text-sm font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>B</span>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900" style={{ fontFamily: 'Outfit, sans-serif' }}>BigStep</h2>
            <p className="text-[10px] font-medium text-gray-400">Performance Hub</p>
          </div>
        </div>
        {activeCycle && (
          <div className="mt-4 rounded-2xl bg-indigo-50/80 px-3 py-2 text-center">
            <span className="text-xs font-semibold text-indigo-600">{activeCycle.label}</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {isAdmin && (
          <NavLink to={`${basePath}/admin/objectives`} className={linkClass}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
            Objectives
          </NavLink>
        )}
        {!isAdmin && (
          <NavLink to={`${basePath}/employee/${currentUser.id}/review`} className={linkClass}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" /></svg>
            My Review
          </NavLink>
        )}
        {hasReports && (
          <NavLink to={`${basePath}/team`} className={linkClass}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
            My Team
          </NavLink>
        )}
      </nav>

      {/* User */}
      <div className="mt-auto rounded-2xl bg-white/50 p-3">
        <div className="flex items-center gap-3">
          <img src={currentUser?.avatarUrl} alt="" className="h-9 w-9 rounded-xl" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-gray-800 truncate">{currentUser?.name}</div>
            <div className="text-[10px] text-gray-400">{currentUser?.title}</div>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate(`${basePath}/login`) }}
          className="mt-2 w-full rounded-xl bg-gray-100/80 py-2 text-[11px] font-medium text-gray-500 transition hover:bg-gray-200/80 hover:text-gray-700"
        >
          Switch User
        </button>
      </div>
    </aside>
  )
}
