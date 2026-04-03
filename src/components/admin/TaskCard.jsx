import { useState } from 'react'
import WeightageInput from '../shared/WeightageInput'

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
      <div className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">{task.title}</span>
          <span className="text-xs text-gray-400">{task.weightage}%</span>
        </div>
      </div>
    )
  }

  if (!editing) {
    return (
      <div
        onClick={() => setEditing(true)}
        className="cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-3 transition hover:border-gray-300 hover:shadow-sm"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">{task.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">{task.weightage}%</span>
            <span className="text-xs text-gray-400">{task.dueDate}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border-2 border-blue-200 bg-blue-50/30 p-4">
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Weightage</label>
            <WeightageInput value={weightage} onChange={setWeightage} />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSave} className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">Save</button>
          <button onClick={handleCancel} className="rounded px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100">Cancel</button>
          <button onClick={() => onDelete(task.id)} className="ml-auto rounded px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50">Delete</button>
        </div>
      </div>
    </div>
  )
}
