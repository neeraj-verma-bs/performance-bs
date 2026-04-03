import { useState, useEffect } from 'react'
import WeightageInput from '../shared/WeightageInput'
import WeightageBar from './WeightageBar'
import TaskCard from './TaskCard'
import { getTasks, createTask, updateTask, deleteTask } from '../../services/api'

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
    <div className="rounded-lg border border-gray-200 bg-white">
      <div
        onClick={() => { if (!editing) setExpanded(!expanded) }}
        className={`cursor-pointer px-4 py-3 ${!editing ? 'hover:bg-gray-50' : ''}`}
      >
        {!editing ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{expanded ? '▼' : '▶'}</span>
              <span className="text-sm font-medium text-gray-800">{objective.title}</span>
              {tasks.length > 0 && (
                <span className="text-xs text-gray-400">
                  {completedCount}/{tasks.length} tasks
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">{objective.weightage}%</span>
              {!disabled && (
                <button
                  onClick={(e) => { e.stopPropagation(); setEditing(true) }}
                  className="text-xs text-blue-500 hover:text-blue-700"
                >
                  Edit
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Description (Measure)</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
                className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="flex gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Target</label>
                <input type="text" value={target} onChange={(e) => setTarget(e.target.value)}
                  className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Weightage</label>
                <WeightageInput value={weightage} onChange={setWeightage} />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">Save</button>
              <button onClick={handleCancel} className="rounded px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100">Cancel</button>
              <button onClick={() => onDelete(objective.id)} className="ml-auto rounded px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50">Delete</button>
            </div>
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3 pl-8">
          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} disabled={disabled} />
            ))}
          </div>
          <WeightageBar items={tasks} />
          {!disabled && (
            <button onClick={handleAddTask}
              className="mt-3 rounded border border-dashed border-gray-300 px-3 py-1.5 text-sm text-gray-500 hover:border-gray-400 hover:text-gray-700">
              + Add Task
            </button>
          )}
        </div>
      )}
    </div>
  )
}
