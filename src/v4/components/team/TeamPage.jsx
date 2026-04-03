import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { getAllReports, getUserReviewStatus, getDepartments } from '../../../services/api'
import StatusBadge from '../shared/StatusBadge'

export default function TeamPage() {
  const { currentUser } = useAuth()
  const { activeCycle } = useReviewCycle()
  const basePath = useBasePath()
  const [reports, setReports] = useState([])
  const [statuses, setStatuses] = useState({})
  const [departments, setDepartments] = useState([])
  const [search, setSearch] = useState('')
  const [filterDept, setFilterDept] = useState('all')

  useEffect(() => {
    if (!currentUser || !activeCycle) return
    getDepartments().then(setDepartments)
    getAllReports(currentUser.id).then(async (users) => {
      setReports(users)
      const statusMap = {}
      for (const u of users) {
        const s = await getUserReviewStatus(u.id, activeCycle.id)
        if (s) statusMap[u.id] = s
      }
      setStatuses(statusMap)
    })
  }, [currentUser, activeCycle])

  if (!currentUser) return null

  const directReports = reports.filter((u) => u.managerId === currentUser.id)
  const indirectReports = reports.filter((u) => u.managerId !== currentUser.id)

  // Stats
  const pendingSubmissions = Object.values(statuses).filter((s) => s.status === 'draft').length
  const awaitingSignoff = Object.values(statuses).filter((s) => s.status === 'in_review').length
  const completedReviews = Object.values(statuses).filter((s) => s.status === 'signed_off').length

  // Filter
  function filterUsers(users) {
    return users.filter((u) => {
      const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.title.toLowerCase().includes(search.toLowerCase())
      const matchDept = filterDept === 'all' || u.departmentId === filterDept
      return matchSearch && matchDept
    })
  }

  const filteredDirect = filterUsers(directReports)
  const filteredIndirect = filterUsers(indirectReports)

  // Unique departments from reports
  const reportDeptIds = [...new Set(reports.map((u) => u.departmentId))]

  function renderUserCard(user) {
    const reviewStatus = statuses[user.id]
    const isDirect = user.managerId === currentUser.id
    return (
      <div key={user.id} className="group rounded-2xl bg-white ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-emerald-200">
        <Link
          to={`${basePath}/employee/${user.id}/review`}
          className="flex items-center justify-between px-5 py-4"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full ring-2 ring-emerald-100 ring-offset-1" />
              {reviewStatus?.status === 'in_review' && isDirect && (
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                </span>
              )}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900">{user.name}</div>
              <div className="text-xs text-gray-400">{user.title} &middot; {departments.find((d) => d.id === user.departmentId)?.name || '—'}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {reviewStatus && <StatusBadge status={reviewStatus.status} />}
            <svg className="h-4 w-4 text-gray-300 transition group-hover:text-emerald-500 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </div>
        </Link>
        {isDirect && reviewStatus?.status !== 'signed_off' && (
          <div className="flex gap-2 border-t border-gray-50 px-5 py-2.5">
            <button
              onClick={(e) => { e.preventDefault() }}
              className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[10px] font-semibold text-amber-700 ring-1 ring-inset ring-amber-200 transition hover:bg-amber-100"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
              Send Reminder
            </button>
            <button
              onClick={(e) => { e.preventDefault() }}
              className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[10px] font-semibold text-blue-700 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-100"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
              Schedule Meeting
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl animate-fade-up" style={{ fontFamily: 'Sora, sans-serif' }}>
      {/* Page header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700 ring-1 ring-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Manager View
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">My Team</h1>
        <p className="mt-1 text-sm text-gray-400">
          {reports.length} team member{reports.length !== 1 ? 's' : ''} in your hierarchy
        </p>
      </div>

      {/* Stats cards */}
      <div className="mb-6 grid grid-cols-3 gap-3 stagger">
        <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
          <div className="text-2xl font-bold text-emerald-700">{pendingSubmissions}</div>
          <div className="text-[11px] font-medium text-emerald-600">Pending Submission</div>
        </div>
        <div className="rounded-2xl bg-green-50 p-4 ring-1 ring-green-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-green-700">{awaitingSignoff}</span>
            {awaitingSignoff > 0 && <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
          </div>
          <div className="text-[11px] font-medium text-green-600">Awaiting Your Sign-off</div>
        </div>
        <div className="rounded-2xl bg-teal-50 p-4 ring-1 ring-teal-100">
          <div className="text-2xl font-bold text-teal-700">{completedReviews}</div>
          <div className="text-[11px] font-medium text-teal-600">Completed</div>
        </div>
      </div>

      {/* Search + filter */}
      <div className="mb-6 flex gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or title..."
            className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm ring-1 ring-inset ring-gray-200 transition focus:ring-emerald-400 focus:outline-none"
          />
        </div>
        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          className="rounded-xl bg-white px-4 py-2.5 text-sm ring-1 ring-inset ring-gray-200 focus:ring-emerald-400 focus:outline-none"
        >
          <option value="all">All Departments</option>
          {reportDeptIds.map((dId) => {
            const dept = departments.find((d) => d.id === dId)
            return dept ? <option key={dId} value={dId}>{dept.name}</option> : null
          })}
        </select>
      </div>

      {filteredDirect.length > 0 && (
        <div className="mb-8">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-emerald-600">
            Direct Reports ({filteredDirect.length})
          </p>
          <div className="space-y-2 stagger">
            {filteredDirect.map(renderUserCard)}
          </div>
        </div>
      )}

      {filteredIndirect.length > 0 && (
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            Indirect Reports ({filteredIndirect.length})
          </p>
          <div className="space-y-2 stagger">
            {filteredIndirect.map(renderUserCard)}
          </div>
        </div>
      )}

      {filteredDirect.length === 0 && filteredIndirect.length === 0 && reports.length > 0 && (
        <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-gray-100">
          <p className="text-sm text-gray-400">No team members match your search</p>
        </div>
      )}

      {reports.length === 0 && (
        <div className="rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-gray-100">
          <svg className="mx-auto h-10 w-10 text-emerald-200" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
          <p className="mt-3 text-sm text-gray-400">No team members in your hierarchy</p>
        </div>
      )}
    </div>
  )
}
