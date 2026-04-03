import { useState, useEffect } from 'react'
import WeightageInput from '../shared/WeightageInput'
import WeightageBar from './WeightageBar'
import ObjectiveCard from './ObjectiveCard'
import { getObjectives, createObjective, updateObjective, deleteObjective } from '../../services/api'

export default function PerspectiveCard({ perspective, onUpdate, onDelete, disabled }) {
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [objectives, setObjectives] = useState([])
  const [title, setTitle] = useState(perspective.title)
  const [weightage, setWeightage] = useState(perspective.weightage)

  useEffect(() => {
    if (expanded) {
      getObjectives(perspective.id).then(setObjectives)
    }
  }, [expanded, perspective.id])

  function handleSave() {
    onUpdate(perspective.id, { title, weightage })
    setEditing(false)
  }

  function handleCancel() {
    setTitle(perspective.title)
    setWeightage(perspective.weightage)
    setEditing(false)
  }

  async function handleAddObjective() {
    await createObjective({
      perspectiveId: perspective.id,
      title: 'New Objective',
      description: '',
      target: '',
      weightage: 0,
    })
    const updated = await getObjectives(perspective.id)
    setObjectives(updated)
  }

  async function handleUpdateObjective(objId, data) {
    await updateObjective(objId, data)
    const updated = await getObjectives(perspective.id)
    setObjectives(updated)
  }

  async function handleDeleteObjective(objId) {
    await deleteObjective(objId)
    const updated = await getObjectives(perspective.id)
    setObjectives(updated)
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div
        onClick={() => { if (!editing) setExpanded(!expanded) }}
        className={`cursor-pointer px-5 py-4 ${!editing ? 'hover:bg-gray-50' : ''}`}
      >
        {!editing ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-gray-400">{expanded ? '▼' : '▶'}</span>
              <h3 className="font-semibold text-gray-900">{perspective.title}</h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {perspective.weightage}%
              </span>
              {!disabled && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); setEditing(true) }}
                    className="text-sm text-blue-500 hover:text-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onDelete(perspective.id) }}
                    className="text-sm text-red-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Weightage</label>
                <WeightageInput value={weightage} onChange={setWeightage} />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">Save</button>
              <button onClick={handleCancel} className="rounded px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100">Cancel</button>
              <button onClick={() => onDelete(perspective.id)} className="ml-auto rounded px-3 py-1 text-sm font-medium text-red-500 hover:bg-red-50">Delete</button>
            </div>
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-gray-100 px-5 py-4 pl-10">
          <div className="space-y-3">
            {objectives.map((obj) => (
              <ObjectiveCard key={obj.id} objective={obj} onUpdate={handleUpdateObjective} onDelete={handleDeleteObjective} disabled={disabled} />
            ))}
          </div>
          <WeightageBar items={objectives} />
          {!disabled && (
            <button onClick={handleAddObjective}
              className="mt-3 rounded border border-dashed border-gray-300 px-3 py-1.5 text-sm text-gray-500 hover:border-gray-400 hover:text-gray-700">
              + Add Objective
            </button>
          )}
        </div>
      )}
    </div>
  )
}
