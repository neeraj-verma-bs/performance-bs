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
    if (user.role === 'admin') {
      navigate(`${basePath}/admin/objectives`)
    } else {
      navigate(`${basePath}/employee/${user.id}/review`)
    }
  }

  function getManagerName(managerId) {
    const mgr = users.find((u) => u.id === managerId)
    return mgr?.name || '—'
  }

  const admin = users.find((u) => u.role === 'admin')
  const employees = users.filter((u) => u.role !== 'admin')
  const filtered = employees.filter((u) => {
    if (!search) return true
    const q = search.toLowerCase()
    const deptName = departments.find((d) => d.id === u.departmentId)?.name || ''
    return u.name.toLowerCase().includes(q) || u.title.toLowerCase().includes(q) || deptName.toLowerCase().includes(q)
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-orange-50/30 to-slate-50">
      <div className="w-full max-w-5xl px-6 py-12">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-lg font-bold text-white shadow-lg shadow-orange-200">
            B
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            BigStep Performance
          </h1>
          <p className="mt-2 text-sm text-gray-400">Select your profile to continue</p>
        </div>

        {admin && (
          <div className="mb-8">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">Admin</p>
            <button
              onClick={() => handleSelect(admin)}
              className="group w-full max-w-xs rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-orange-200"
            >
              <div className="flex items-center gap-3">
                <img src={admin.avatarUrl} alt={admin.name} className="h-11 w-11 rounded-full ring-2 ring-orange-100 ring-offset-1" />
                <div>
                  <div className="font-semibold text-gray-900">{admin.name}</div>
                  <div className="text-xs text-gray-400">{admin.title}</div>
                </div>
                <span className="ml-auto rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Admin
                </span>
              </div>
            </button>
          </div>
        )}

        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Team Members</p>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-48 rounded-xl bg-white py-2 pl-9 pr-3 text-xs ring-1 ring-inset ring-gray-200 transition focus:w-64 focus:ring-orange-300 focus:outline-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 stagger">
          {filtered.map((user) => {
            const reports = users.filter((u) => u.managerId === user.id)
            return (
              <button
                key={user.id}
                onClick={() => handleSelect(user)}
                className="group rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-orange-200"
              >
                <div className="flex items-center gap-3">
                  <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full ring-2 ring-gray-100 ring-offset-1 transition group-hover:ring-orange-100" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate">{user.name}</div>
                    <div className="text-xs text-gray-400">{user.title}</div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-gray-50 px-2 py-0.5 text-[11px] font-medium text-gray-500 ring-1 ring-inset ring-gray-200">
                    {departments.find((d) => d.id === user.departmentId)?.name || '—'}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    &larr; {getManagerName(user.managerId)}
                  </span>
                  {reports.length > 0 && (
                    <span className="ml-auto rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-600">
                      {reports.length} report{reports.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && search && (
            <div className="col-span-full rounded-2xl bg-white py-8 text-center ring-1 ring-gray-100">
              <p className="text-sm text-gray-400">No users match &ldquo;{search}&rdquo;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
