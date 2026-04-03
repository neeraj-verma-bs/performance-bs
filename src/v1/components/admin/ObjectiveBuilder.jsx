import { useState, useEffect, useCallback, useRef } from 'react'
import { getDepartments, createDepartment, deleteDepartment, getPerspectives, createPerspective, updatePerspective, deletePerspective } from '../../../services/api'
import PerspectiveCard from './PerspectiveCard'
import WeightageBar from './WeightageBar'

export default function ObjectiveBuilder() {
  const [departments, setDepartments] = useState([])
  const [activeDeptId, setActiveDeptId] = useState(null)
  const [perspectives, setPerspectives] = useState([])
  const [newDeptName, setNewDeptName] = useState('')
  const [showNewDept, setShowNewDept] = useState(false)
  const [excelFile, setExcelFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const loadDepartments = useCallback(async () => {
    const data = await getDepartments()
    setDepartments(data)
    if (!activeDeptId && data.length > 0) setActiveDeptId(data[0].id)
  }, [activeDeptId])

  useEffect(() => {
    loadDepartments() // eslint-disable-line react-hooks/set-state-in-effect
  }, [loadDepartments])

  const loadPerspectives = useCallback(async () => {
    const data = await getPerspectives()
    setPerspectives(data)
  }, [])

  useEffect(() => {
    loadPerspectives() // eslint-disable-line react-hooks/set-state-in-effect
  }, [loadPerspectives])

  async function handleAddDepartment() {
    if (!newDeptName.trim()) return
    const dept = await createDepartment(newDeptName.trim())
    setNewDeptName('')
    setShowNewDept(false)
    await loadDepartments()
    setActiveDeptId(dept.id)
  }

  async function handleDeleteDepartment(deptId) {
    await deleteDepartment(deptId)
    const updated = await getDepartments()
    setDepartments(updated)
    if (activeDeptId === deptId) setActiveDeptId(updated[0]?.id || null)
  }

  async function handleAddPerspective() {
    await createPerspective({ title: 'New Perspective', weightage: 0 })
    await loadPerspectives()
  }

  async function handleUpdatePerspective(id, data) {
    await updatePerspective(id, data)
    await loadPerspectives()
  }

  async function handleDeletePerspective(id) {
    await deletePerspective(id)
    await loadPerspectives()
  }

  function handleFileDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0]
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      setExcelFile(file)
    }
  }

  const activeDept = departments.find((d) => d.id === activeDeptId)
  const totalWeight = perspectives.reduce((sum, p) => sum + p.weightage, 0)

  return (
    <div className="mx-auto max-w-5xl animate-fade-up">
      {/* Hero header */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-8 py-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMC0ySDI0djJoMTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -left-8 -bottom-8 h-36 w-36 rounded-full bg-amber-500/10 blur-2xl" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-orange-300 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
                Admin Console
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">Objective Builder</h1>
              <p className="mt-1 text-sm text-slate-400">Define perspectives and objectives by department</p>
            </div>
            <div className="flex gap-3">
              <div className="rounded-2xl bg-white/5 px-5 py-3 text-center backdrop-blur-sm ring-1 ring-white/10">
                <div className="text-2xl font-bold text-white">{departments.length}</div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Departments</div>
              </div>
              <div className="rounded-2xl bg-white/5 px-5 py-3 text-center backdrop-blur-sm ring-1 ring-white/10">
                <div className="text-2xl font-bold text-white">{perspectives.length}</div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Perspectives</div>
              </div>
              <div className={`rounded-2xl px-5 py-3 text-center backdrop-blur-sm ring-1 ${totalWeight === 100 ? 'bg-emerald-500/10 ring-emerald-500/20' : 'bg-amber-500/10 ring-amber-500/20'}`}>
                <div className={`text-2xl font-bold ${totalWeight === 100 ? 'text-emerald-400' : 'text-amber-400'}`}>{totalWeight}%</div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Total Weight</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department tabs */}
      <div className="mb-6">
        <div className="flex items-center gap-1 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-gray-100">
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDeptId(dept.id)}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeDeptId === dept.id
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm shadow-orange-200'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {dept.name}
            </button>
          ))}
          {!showNewDept ? (
            <button
              onClick={() => setShowNewDept(true)}
              className="rounded-xl px-4 py-2.5 text-sm text-gray-300 transition hover:bg-gray-50 hover:text-orange-500"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </button>
          ) : (
            <div className="flex items-center gap-2 px-2">
              <input
                type="text"
                value={newDeptName}
                onChange={(e) => setNewDeptName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddDepartment(); if (e.key === 'Escape') { setShowNewDept(false); setNewDeptName('') } }}
                placeholder="Department name..."
                autoFocus
                className="w-40 rounded-lg bg-gray-50 px-3 py-1.5 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-orange-300 focus:outline-none"
              />
              <button onClick={handleAddDepartment} className="rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-600">Add</button>
              <button onClick={() => { setShowNewDept(false); setNewDeptName('') }} className="text-xs text-gray-400 hover:text-gray-600">&times;</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          {!activeDept && (
            <div className="rounded-2xl bg-white px-6 py-20 text-center ring-1 ring-gray-100">
              <svg className="mx-auto h-12 w-12 text-gray-200" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 7.5h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>
              <p className="mt-4 text-sm font-medium text-gray-400">Create a department to start adding objectives</p>
            </div>
          )}

          {activeDept && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                  {activeDept.name}
                </h2>
                <button
                  onClick={() => handleDeleteDepartment(activeDept.id)}
                  className="rounded-lg px-2.5 py-1 text-[11px] font-medium text-red-400 ring-1 ring-inset ring-red-100 transition hover:bg-red-50 hover:text-red-600"
                >
                  Delete Dept
                </button>
              </div>

              <div className="space-y-4 stagger">
                {perspectives.map((persp) => (
                  <PerspectiveCard
                    key={persp.id}
                    perspective={persp}
                    departmentId={activeDeptId}
                    onUpdate={handleUpdatePerspective}
                    onDelete={handleDeletePerspective}
                    disabled={false}
                  />
                ))}
              </div>

              <WeightageBar items={perspectives} />

              <button
                onClick={handleAddPerspective}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 py-4 text-sm font-medium text-gray-400 transition hover:border-orange-300 hover:text-orange-500"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                Add Perspective
              </button>
            </>
          )}
        </div>

        {/* Sidebar: Excel Upload */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-800">
              <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
              Import from Excel
            </h3>
            <p className="mt-1 text-xs text-gray-400 leading-relaxed">
              Upload an .xlsx or .xls file to bulk-import objectives, tasks, and weightages.
            </p>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-4 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
                dragOver
                  ? 'border-emerald-400 bg-emerald-50/50'
                  : excelFile
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={handleFileDrop}
              />
              {!excelFile ? (
                <>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 ring-1 ring-gray-200">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-gray-600">
                    {dragOver ? 'Drop file here' : 'Drop Excel file or click to browse'}
                  </p>
                  <p className="mt-1 text-[10px] text-gray-400">.xlsx, .xls supported</p>
                </>
              ) : (
                <>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
                    <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-gray-700">{excelFile.name}</p>
                  <p className="mt-0.5 text-[10px] text-gray-400">{(excelFile.size / 1024).toFixed(1)} KB</p>
                </>
              )}
            </div>

            {excelFile && (
              <div className="mt-3 flex gap-2">
                <button className="flex-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-2 text-xs font-bold text-white shadow-sm shadow-emerald-200 transition hover:shadow-md">
                  Process File
                </button>
                <button
                  onClick={() => setExcelFile(null)}
                  className="rounded-xl px-3 py-2 text-xs font-medium text-gray-400 ring-1 ring-inset ring-gray-200 transition hover:bg-gray-50"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Quick tips */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-5 ring-1 ring-orange-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-700">Quick Tips</h3>
            <ul className="mt-3 space-y-2">
              <li className="flex gap-2 text-xs text-orange-600/80">
                <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                Perspective weightages must total 100%
              </li>
              <li className="flex gap-2 text-xs text-orange-600/80">
                <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                Each department has its own objectives
              </li>
              <li className="flex gap-2 text-xs text-orange-600/80">
                <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                Objectives within a perspective should sum to 100%
              </li>
              <li className="flex gap-2 text-xs text-orange-600/80">
                <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" />
                Use Excel import for bulk operations
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
