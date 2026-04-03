import { useState, useEffect, useCallback, useRef } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts'
import { getDepartments, createDepartment, deleteDepartment, getPerspectives, getAllObjectives, createPerspective, updatePerspective, deletePerspective } from '../../../services/api'
import PerspectiveCard from './PerspectiveCard'
import WeightageBar from './WeightageBar'

const DEPT_COLORS = ['#059669', '#0891b2', '#7c3aed', '#dc2626', '#d97706', '#0d9488']

export default function ObjectiveBuilder() {
  const [departments, setDepartments] = useState([])
  const [activeDeptId, setActiveDeptId] = useState(null)
  const [perspectives, setPerspectives] = useState([])
  const [allObjectives, setAllObjectives] = useState([])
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

  // Load all objectives for charts
  useEffect(() => {
    getAllObjectives().then(setAllObjectives) // eslint-disable-line react-hooks/set-state-in-effect
  }, [departments])

  async function handleAddDepartment() {
    if (!newDeptName.trim()) return
    const dept = await createDepartment(newDeptName.trim())
    setNewDeptName(''); setShowNewDept(false)
    await loadDepartments(); setActiveDeptId(dept.id)
  }

  async function handleDeleteDepartment(deptId) {
    await deleteDepartment(deptId)
    const updated = await getDepartments(); setDepartments(updated)
    if (activeDeptId === deptId) setActiveDeptId(updated[0]?.id || null)
  }

  async function handleAddPerspective() {
    await createPerspective({ title: 'New Perspective', weightage: 0 })
    await loadPerspectives()
  }

  async function handleUpdatePerspective(id, data) { await updatePerspective(id, data); await loadPerspectives() }
  async function handleDeletePerspective(id) { await deletePerspective(id); await loadPerspectives() }

  function handleFileDrop(e) {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0]
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) setExcelFile(file)
  }

  const activeDept = departments.find((d) => d.id === activeDeptId)
  const totalWeight = perspectives.reduce((sum, p) => sum + p.weightage, 0)

  // Chart data: objectives per department
  const objsByDept = departments.map((d, i) => ({
    name: d.name,
    count: allObjectives.filter((o) => o.departmentId === d.id).length,
    fill: DEPT_COLORS[i % DEPT_COLORS.length],
  }))

  // Perspective weight distribution
  const perspData = perspectives.map((p) => ({ name: p.title, value: p.weightage }))

  return (
    <div className="animate-fade-up" style={{ fontFamily: 'Sora, sans-serif' }}>
      {/* Stats row */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-600 p-5 text-white">
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">Departments</p>
          <p className="mt-1 text-3xl font-bold">{departments.length}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Perspectives</p>
          <p className="mt-1 text-3xl font-bold text-gray-800">{perspectives.length}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Objectives</p>
          <p className="mt-1 text-3xl font-bold text-gray-800">{allObjectives.length}</p>
        </div>
        <div className={`rounded-2xl border p-5 ${totalWeight === 100 ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Weightage</p>
          <p className={`mt-1 text-3xl font-bold ${totalWeight === 100 ? 'text-emerald-700' : 'text-amber-700'}`}>{totalWeight}%</p>
        </div>
      </div>

      {/* Charts row */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        {/* Objectives per department bar chart */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">Objectives per Department</p>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={objsByDept} barSize={28}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis hide allowDecimals={false} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fontSize: 12, fontWeight: 700, fill: '#374151' }}>
                  {objsByDept.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Perspective weight donut */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">Perspective Weights</p>
          <div className="flex items-center gap-6">
            <div className="h-28 w-28 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={perspData} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value" strokeWidth={0}>
                    {perspData.map((_, i) => <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {perspectives.map((p, i) => (
                <div key={p.id} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: DEPT_COLORS[i % DEPT_COLORS.length] }} />
                  <span className="text-xs text-gray-600">{p.title}</span>
                  <span className="ml-auto text-xs font-bold text-gray-800">{p.weightage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Department tabs */}
      <div className="mb-6">
        <div className="flex items-center gap-1 rounded-2xl bg-white p-1.5 ring-1 ring-gray-100">
          {departments.map((dept) => (
            <button key={dept.id} onClick={() => setActiveDeptId(dept.id)}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeDeptId === dept.id ? 'bg-emerald-700 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}>
              {dept.name}
            </button>
          ))}
          {!showNewDept ? (
            <button onClick={() => setShowNewDept(true)} className="rounded-xl px-4 py-2.5 text-sm text-gray-300 transition hover:bg-gray-50 hover:text-emerald-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </button>
          ) : (
            <div className="flex items-center gap-2 px-2">
              <input type="text" value={newDeptName} onChange={(e) => setNewDeptName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddDepartment(); if (e.key === 'Escape') { setShowNewDept(false); setNewDeptName('') } }}
                placeholder="Department name..." autoFocus
                className="w-40 rounded-lg bg-gray-50 px-3 py-1.5 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
              <button onClick={handleAddDepartment} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500">Add</button>
              <button onClick={() => { setShowNewDept(false); setNewDeptName('') }} className="text-xs text-gray-400">&times;</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main content — 2 cols */}
        <div className="col-span-2">
          {!activeDept && (
            <div className="rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-gray-100">
              <p className="text-sm text-gray-400">Create a department to start adding objectives</p>
            </div>
          )}
          {activeDept && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{activeDept.name}
                </h2>
                <button onClick={() => handleDeleteDepartment(activeDept.id)}
                  className="rounded-lg px-2.5 py-1 text-[11px] font-medium text-red-400 ring-1 ring-inset ring-red-100 transition hover:bg-red-50 hover:text-red-600">
                  Delete Dept
                </button>
              </div>
              <div className="space-y-4 stagger">
                {perspectives.map((persp) => (
                  <PerspectiveCard key={persp.id} perspective={persp} departmentId={activeDeptId}
                    onUpdate={handleUpdatePerspective} onDelete={handleDeletePerspective} disabled={false} />
                ))}
              </div>
              <WeightageBar items={perspectives} />
              <button onClick={handleAddPerspective}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 py-4 text-sm font-medium text-gray-400 transition hover:border-emerald-300 hover:text-emerald-600">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                Add Perspective
              </button>
            </>
          )}
        </div>

        {/* Sidebar — Excel upload + tips */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-800">
              <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
              Import from Excel
            </h3>
            <p className="mt-1 text-xs text-gray-400">Upload .xlsx or .xls to bulk-import objectives.</p>
            <div onDragOver={(e) => { e.preventDefault(); setDragOver(true) }} onDragLeave={() => setDragOver(false)} onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-4 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
                dragOver ? 'border-emerald-400 bg-emerald-50/50' : excelFile ? 'border-emerald-300 bg-emerald-50/30' : 'border-gray-200 hover:border-emerald-300'
              }`}>
              <input ref={fileInputRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={handleFileDrop} />
              {!excelFile ? (
                <>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 ring-1 ring-gray-200">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-gray-600">{dragOver ? 'Drop here' : 'Drop file or click'}</p>
                  <p className="mt-1 text-[10px] text-gray-400">.xlsx, .xls</p>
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
                <button className="flex-1 rounded-xl bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-500">Process</button>
                <button onClick={() => setExcelFile(null)} className="rounded-xl px-3 py-2 text-xs text-gray-400 ring-1 ring-gray-200 hover:bg-gray-50">Remove</button>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">Quick Tips</h3>
            <ul className="mt-3 space-y-2">
              {['Perspective weights must total 100%', 'Each department has its own objectives', 'Objective weights within a perspective sum to 100%', 'Use Excel for bulk imports'].map((tip) => (
                <li key={tip} className="flex gap-2 text-xs text-emerald-700/80">
                  <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />{tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
