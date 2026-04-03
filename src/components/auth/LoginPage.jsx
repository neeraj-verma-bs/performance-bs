import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../contexts/AuthContext'
import { getUsers } from '../../services/api'

const ROLE_COLORS = {
  admin: 'bg-indigo-500',
  manager: 'bg-emerald-600',
  employee: 'bg-amber-600',
}

const ROLE_DESCRIPTIONS = {
  admin: 'Manage objectives, perspectives, and review cycles',
  manager: 'Review and rate direct reports, sign off reviews',
  employee: 'Rate your tasks, add comments, submit self-ratings',
}

export default function LoginPage() {
  const [users, setUsers] = useState([])
  const { login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getUsers().then(setUsers)
  }, [])

  function handleSelect(user) {
    login(user)
    if (user.role === 'admin') {
      navigate('/admin/objectives')
    } else {
      navigate(`/employee/${user.id}/review`)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-3xl px-4">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          BigStep Performance Tracker
        </h1>
        <p className="mb-8 text-center text-gray-500">Select a user to continue</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => handleSelect(user)}
              className="group rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md hover:border-gray-300"
            >
              <div className="mb-4 flex items-center gap-3">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <div className="font-semibold text-gray-900">{user.name}</div>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white ${ROLE_COLORS[user.role]}`}
                  >
                    {user.role}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-500">{user.department}</p>
              <p className="mt-2 text-sm text-gray-400">
                {ROLE_DESCRIPTIONS[user.role]}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
