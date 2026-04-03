import { NavLink } from 'react-router'
import { useAuth } from '../../contexts/AuthContext'

export default function Sidebar() {
  const { currentUser, logout } = useAuth()

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`

  return (
    <aside className="flex h-screen w-56 flex-col border-r border-gray-200 bg-white">
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900">BigStep</h2>
        <p className="text-xs text-gray-400">Performance Tracker</p>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {currentUser?.role === 'admin' && (
          <NavLink to="/admin/objectives" className={linkClass}>
            Objective Builder
          </NavLink>
        )}
        {currentUser?.role === 'manager' && (
          <>
            <NavLink to={`/employee/${currentUser.id}/review`} className={linkClass}>
              My Review
            </NavLink>
            <NavLink to={`/employee/user-employee/review`} className={linkClass}>
              Employee Review
            </NavLink>
          </>
        )}
        {currentUser?.role === 'employee' && (
          <NavLink to={`/employee/${currentUser.id}/review`} className={linkClass}>
            My Review
          </NavLink>
        )}
      </nav>
      <div className="border-t border-gray-200 p-3">
        <button
          onClick={() => { logout(); window.location.href = '/login' }}
          className="w-full rounded-lg px-3 py-2 text-left text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        >
          Switch User
        </button>
      </div>
    </aside>
  )
}
