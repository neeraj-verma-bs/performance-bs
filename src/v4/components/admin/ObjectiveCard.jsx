import { useState, useEffect } from 'react'
import WeightageInput from '../shared/WeightageInput'
import WeightageBar from './WeightageBar'
import TaskCard from './TaskCard'
import { getTasks, createTask, updateTask, deleteTask } from '../../../services/api'

export default function ObjectiveCard({ objective, onUpdate, onDelete, disabled }) {
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState(objective.title)
  const [description, setDescription] = useState(objective.description)
  const [target, setTarget] = useState(objective.target)
  const [weightage, setWeightage] = useState(objective.weightage)

  useEffect(() => {
    if (expanded) {
      getTasks(objective.id).then(setTasks)
    }
  }, [expanded, objective.id])

  function handleSave() {
    onUpdate(objective.id, { title, description, target, weightage })
    setEditing(false)
  }

  function handleCancel() {
    setTitle(objective.title)
    setDescription(objective.description)
    setTarget(objective.target)
    setWeightage(objective.weightage)
    setEditing(false)
  }

  async function handleAddTask() {
    await createTask({ objectiveId: objective.id, title: 'New Task', weightage: 0, dueDate: '' })
    const updated = await getTasks(objective.id)
    setTasks(updated)
  }

  async function handleUpdateTask(taskId, data) {
    await updateTask(taskId, data)
    const updated = await getTasks(objective.id)
    setTasks(updated)
  }

  async function handleDeleteTask(taskId) {
    await deleteTask(taskId)
    const updated = await getTasks(objective.id)
    setTasks(updated)
  }

  const completedCount = tasks.filter((t) => t.status === 'completed').length

  return (
    <div className="rounded-xl bg-white ring-1 ring-gray-100" style={{ fontFamily: 'Sora, sans-serif' }}>
      <div
        onClick={() => { if (!editing) setExpanded(!expanded) }}
        className={`cursor-pointer px-4 py-3 ${!editing ? 'transition hover:bg-gray-50/50' : ''}`}
      >
        {!editing ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <svg className={`h-3.5 w-3.5 shrink-0 text-gray-300 transition ${expanded ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              <span className="text-sm font-semibold text-gray-800 truncate">{objective.title}</span>
              {tasks.length > 0 && (
                <span className="shrink-0 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600 ring-1 ring-inset ring-emerald-200">
                  {completedCount}/{tasks.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="rounded-md bg-gray-50 px-2 py-0.5 text-xs font-semibold text-gray-500 ring-1 ring-inset ring-gray-200">{objective.weightage}%</span>
              {!disabled && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); setEditing(true) }}
                    className="rounded-md px-1.5 py-0.5 text-[11px] font-medium text-gray-400 transition hover:bg-emerald-50 hover:text-emerald-600">Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); onDelete(objective.id) }}
                    className="rounded-md px-1.5 py-0.5 text-[11px] font-medium text-gray-400 transition hover:bg-red-50 hover:text-red-500">Delete</button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Title</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg bg-gray-50 px-3 py-2 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
                className="w-full rounded-lg bg-gray-50 px-3 py-2 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Target</label>
                <input type="text" value={target} onChange={(e) => setTarget(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 px-3 py-2 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Weight</label>
                <WeightageInput value={weightage} onChange={setWeightage} />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700">Save</button>
              <button onClick={handleCancel} className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100">Cancel</button>
              <button onClick={() => onDelete(objective.id)} className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-600">Delete</button>
            </div>
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-gray-50 px-4 py-3 pl-9">
          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} disabled={disabled} />
            ))}
          </div>
          {tasks.length > 0 && <WeightageBar items={tasks} />}
          {!disabled && (
            <button onClick={handleAddTask}
              className="mt-2 flex items-center gap-1.5 rounded-lg border border-dashed border-gray-200 px-3 py-1.5 text-[11px] font-medium text-gray-400 transition hover:border-emerald-400 hover:text-emerald-600">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              Add Task
            </button>
          )}
        </div>
      )}
    </div>
  )
}
