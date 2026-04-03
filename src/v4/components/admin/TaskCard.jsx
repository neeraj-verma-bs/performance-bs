import { useState } from 'react'
import WeightageInput from '../shared/WeightageInput'
import StatusBadge from '../shared/StatusBadge'

export default function TaskCard({ task, onUpdate, onDelete, disabled }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [weightage, setWeightage] = useState(task.weightage)
  const [dueDate, setDueDate] = useState(task.dueDate)
  const [status, setStatus] = useState(task.status)

  function handleSave() {
    onUpdate(task.id, { title, weightage, dueDate, status })
    setEditing(false)
  }

  function handleCancel() {
    setTitle(task.title)
    setWeightage(task.weightage)
    setDueDate(task.dueDate)
    setStatus(task.status)
    setEditing(false)
  }

  if (disabled) {
    return (
      <div className="rounded-lg bg-gray-50/80 px-3 py-2.5 ring-1 ring-gray-100" style={{ fontFamily: 'Sora, sans-serif' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">{task.title}</span>
            <StatusBadge status={task.status} />
          </div>
          <span className="text-xs font-medium text-gray-400">{task.weightage}%</span>
        </div>
      </div>
    )
  }

  if (!editing) {
    return (
      <div
        onClick={() => setEditing(true)}
        className="group cursor-pointer rounded-lg bg-gray-50/50 px-3 py-2.5 ring-1 ring-gray-100 transition-all hover:bg-white hover:ring-emerald-200 hover:shadow-sm"
        style={{ fontFamily: 'Sora, sans-serif' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <svg className="h-3 w-3 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-sm text-gray-700 truncate">{task.title}</span>
            <StatusBadge status={task.status} />
          </div>
          <div className="flex items-center gap-2.5 shrink-0 text-xs text-gray-400">
            <span className="font-medium">{task.weightage}%</span>
            {task.dueDate && <span>{task.dueDate}</span>}
            <svg className="h-3 w-3 text-emerald-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-white p-4 ring-2 ring-emerald-200 shadow-sm" style={{ fontFamily: 'Sora, sans-serif' }}>
      <div className="space-y-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg bg-gray-50 px-3 py-2 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
        </div>
        <div className="flex gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Weight</label>
            <WeightageInput value={weightage} onChange={setWeightage} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg bg-gray-50 px-3 py-1.5 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg bg-gray-50 px-3 py-1.5 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none">
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSave} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700">Save</button>
          <button onClick={handleCancel} className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100">Cancel</button>
          <button onClick={() => onDelete(task.id)} className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-600">Delete</button>
        </div>
      </div>
    </div>
  )
}
