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
  const filtered = employees.filter((u) => {
    if (!search) return true
    const q = search.toLowerCase()
    return u.name.toLowerCase().includes(q) || u.title.toLowerCase().includes(q)
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50">
      <div className="w-full max-w-4xl px-6 py-16">
        <div className="mb-12">
          <div className="mb-4">
            <img src="/logo.svg" alt="BigStep" className="h-10" />
          </div>
          <h1 className="mt-2 font-serif text-5xl font-bold text-stone-900" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Welcome back.
          </h1>
          <p className="mt-2 text-stone-400">Select your profile to continue</p>
        </div>

        {admin && (
          <div className="mb-10">
            <button onClick={() => handleSelect(admin)}
              className="group flex items-center gap-4 rounded-xl border border-stone-200 bg-white px-5 py-4 transition hover:shadow-md hover:border-stone-300">
              <img src={admin.avatarUrl} alt="" className="h-12 w-12 rounded-xl" />
              <div className="text-left">
                <div className="font-semibold text-stone-900">{admin.name}</div>
                <div className="text-xs text-stone-400">{admin.title}</div>
              </div>
              <span className="ml-auto rounded-full bg-stone-900 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Admin</span>
            </button>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Team</p>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
            className="w-48 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none" />
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((user) => (
            <button key={user.id} onClick={() => handleSelect(user)}
              className="group flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:shadow-md hover:border-stone-300">
              <img src={user.avatarUrl} alt="" className="h-10 w-10 rounded-xl" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-stone-800 truncate">{user.name}</div>
                <div className="text-[11px] text-stone-400">{user.title}</div>
                <div className="text-[10px] text-teal-600">{departments.find((d) => d.id === user.departmentId)?.name}</div>
              </div>
              <svg className="h-4 w-4 shrink-0 text-stone-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
