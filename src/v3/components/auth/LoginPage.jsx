import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { getUsers, getDepartments } from '../../../services/api'

export default function LoginPage() {
  const basePath = useBasePath()
  const [users, setUsers] = useState([])
  const [departments, setDepartments] = useState([])
  const [search, setSearch] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getUsers().then(setUsers)
    getDepartments().then(setDepartments)
  }, [])

  function handleSelect(user) {
    login(user)
    navigate(user.role === 'admin' ? `${basePath}/admin/objectives` : `${basePath}/employee/${user.id}/review`)
  }

  const admin = users.find((u) => u.role === 'admin')
  const employees = users.filter((u) => u.role !== 'admin')
  const filtered = employees.filter((u) => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100" />
      <div className="fixed inset-0">
        <div className="absolute left-1/3 top-1/4 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/3 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />
        <div className="absolute right-1/3 top-1/3 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />
      </div>
      <div className="relative z-10 w-full max-w-4xl px-6 py-16" style={{ fontFamily: 'Outfit, sans-serif' }}>
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-200">
            <span className="text-xl font-bold text-white">B</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">BigStep</h1>
          <p className="mt-2 text-gray-400">Select your profile</p>
        </div>

        {admin && (
          <div className="mb-8 flex justify-center">
            <button onClick={() => handleSelect(admin)}
              className="flex items-center gap-4 rounded-2xl bg-white/60 px-6 py-4 shadow-sm backdrop-blur-xl ring-1 ring-white/80 transition hover:shadow-md hover:bg-white/80">
              <img src={admin.avatarUrl} alt="" className="h-12 w-12 rounded-xl" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">{admin.name}</div>
                <div className="text-xs text-gray-400">{admin.title}</div>
              </div>
              <span className="ml-4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Admin</span>
            </button>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-400">TEAM</p>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
            className="w-52 rounded-xl bg-white/60 px-3 py-2 text-xs backdrop-blur-sm ring-1 ring-white/80 focus:ring-indigo-300 focus:outline-none" />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((user) => (
            <button key={user.id} onClick={() => handleSelect(user)}
              className="group rounded-2xl bg-white/60 p-5 text-left shadow-sm backdrop-blur-sm ring-1 ring-white/80 transition hover:shadow-md hover:bg-white/80">
              <div className="flex items-center gap-3">
                <img src={user.avatarUrl} alt="" className="h-10 w-10 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-gray-800 truncate">{user.name}</div>
                  <div className="text-[11px] text-gray-400">{user.title}</div>
                </div>
              </div>
              <div className="mt-3 text-[10px] text-indigo-500">{departments.find((d) => d.id === user.departmentId)?.name}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
