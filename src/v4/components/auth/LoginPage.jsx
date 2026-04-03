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

  useEffect(() => { getUsers().then(setUsers); getDepartments().then(setDepartments) }, [])

  function handleSelect(user) {
    login(user)
    navigate(user.role === 'admin' ? `${basePath}/admin/objectives` : `${basePath}/employee/${user.id}/review`)
  }

  function getDeptName(id) { return departments.find((d) => d.id === id)?.name || '' }
  function getManagerName(id) { return users.find((u) => u.id === id)?.name || '—' }

  const admin = users.find((u) => u.role === 'admin')
  const employees = users.filter((u) => u.role !== 'admin')
  const filtered = employees.filter((u) => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="relative flex min-h-screen items-center justify-center" style={{ fontFamily: 'Sora, sans-serif', background: '#fafaf8' }}>
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="relative z-10 w-full max-w-4xl px-6 py-16">
        <div className="mb-12">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-green-500 text-lg font-bold text-white shadow-lg shadow-emerald-200">B</div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-400">Choose your profile to continue</p>
        </div>

        {admin && (
          <div className="mb-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">Admin</p>
            <button onClick={() => handleSelect(admin)}
              className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 transition hover:shadow-md hover:border-emerald-300">
              <img src={admin.avatarUrl} alt="" className="h-12 w-12 rounded-2xl" />
              <div className="text-left"><div className="font-semibold text-gray-900">{admin.name}</div><div className="text-xs text-gray-400">{admin.title}</div></div>
              <span className="ml-auto rounded-full bg-emerald-800 px-3 py-0.5 text-[10px] font-bold uppercase text-white">Admin</span>
            </button>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Team Members</p>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
              className="w-52 rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs transition focus:border-emerald-400 focus:outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 stagger">
          {filtered.map((user) => {
            const reports = users.filter((u) => u.managerId === user.id)
            return (
              <button key={user.id} onClick={() => handleSelect(user)}
                className="group rounded-2xl border border-gray-200 bg-white p-5 text-left transition hover:shadow-md hover:border-emerald-300">
                <div className="flex items-center gap-3">
                  <img src={user.avatarUrl} alt="" className="h-10 w-10 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-gray-900 truncate">{user.name}</div>
                    <div className="text-[11px] text-gray-400">{user.title}</div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">{getDeptName(user.departmentId)}</span>
                  <span className="text-[10px] text-gray-400">&larr; {getManagerName(user.managerId)}</span>
                  {reports.length > 0 && <span className="ml-auto text-[10px] font-semibold text-emerald-600">{reports.length} reports</span>}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
