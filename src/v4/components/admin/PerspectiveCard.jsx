import { useState, useEffect } from 'react'
import WeightageInput from '../shared/WeightageInput'
import WeightageBar from './WeightageBar'
import ObjectiveCard from './ObjectiveCard'
import { getObjectives, createObjective, updateObjective, deleteObjective } from '../../../services/api'

export default function PerspectiveCard({ perspective, departmentId, onUpdate, onDelete, disabled }) {
  const [editing, setEditing] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [objectives, setObjectives] = useState([])
  const [title, setTitle] = useState(perspective.title)
  const [weightage, setWeightage] = useState(perspective.weightage)

  useEffect(() => {
    if (expanded && departmentId) {
      getObjectives(perspective.id, departmentId).then(setObjectives)
    }
  }, [expanded, perspective.id, departmentId])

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
      departmentId,
      title: 'New Objective',
      description: '',
      target: '',
      weightage: 0,
    })
    const updated = await getObjectives(perspective.id, departmentId)
    setObjectives(updated)
  }

  async function handleUpdateObjective(objId, data) {
    await updateObjective(objId, data)
    const updated = await getObjectives(perspective.id, departmentId)
    setObjectives(updated)
  }

  async function handleDeleteObjective(objId) {
    await deleteObjective(objId)
    const updated = await getObjectives(perspective.id, departmentId)
    setObjectives(updated)
  }

  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-100" style={{ fontFamily: 'Sora, sans-serif' }}>
      <div
        onClick={() => { if (!editing) setExpanded(!expanded) }}
        className={`cursor-pointer px-5 py-4 ${!editing ? 'transition hover:bg-gray-50/50' : ''}`}
      >
        {!editing ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className={`h-4 w-4 text-gray-300 transition ${expanded ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              <div className="h-2 w-2 rounded-full bg-gradient-to-br from-emerald-500 to-green-400" />
              <h3 className="font-semibold tracking-tight text-gray-900">{perspective.title}</h3>
              {objectives.length > 0 && (
                <span className="text-xs text-gray-400">{objectives.length} objective{objectives.length !== 1 ? 's' : ''}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                {perspective.weightage}%
              </span>
              {!disabled && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); setEditing(true) }}
                    className="text-xs font-medium text-gray-400 hover:text-emerald-600">Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); onDelete(perspective.id) }}
                    className="text-xs font-medium text-gray-400 hover:text-red-500">Delete</button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 px-3 py-1.5 text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Weightage</label>
                <WeightageInput value={weightage} onChange={setWeightage} />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700">Save</button>
              <button onClick={handleCancel} className="rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100">Cancel</button>
              <button onClick={() => onDelete(perspective.id)} className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-50 hover:text-red-600">Delete</button>
            </div>
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t border-gray-50 px-5 py-4 pl-12">
          <div className="space-y-3">
            {objectives.map((obj) => (
              <ObjectiveCard key={obj.id} objective={obj} onUpdate={handleUpdateObjective} onDelete={handleDeleteObjective} disabled={disabled} />
            ))}
          </div>
          {objectives.length > 0 && <WeightageBar items={objectives} />}
          {!disabled && (
            <button onClick={handleAddObjective}
              className="mt-3 rounded-xl border border-dashed border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-400 transition hover:border-emerald-400 hover:text-emerald-600">
              + Add Objective
            </button>
          )}
          {objectives.length === 0 && (
            <p className="text-xs text-gray-300">No objectives for this department yet</p>
          )}
        </div>
      )}
    </div>
  )
}
