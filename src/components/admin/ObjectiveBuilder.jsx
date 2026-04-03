import { useState, useEffect, useCallback } from 'react'
import { useReviewCycle } from '../../contexts/ReviewCycleContext'
import { getPerspectives, createPerspective, updatePerspective, deletePerspective } from '../../services/api'
import PerspectiveCard from './PerspectiveCard'
import WeightageBar from './WeightageBar'

export default function ObjectiveBuilder() {
  const { activeCycle } = useReviewCycle()
  const [perspectives, setPerspectives] = useState([])

  const disabled = activeCycle?.status !== 'draft'

  const loadPerspectives = useCallback(async () => {
    const data = await getPerspectives()
    setPerspectives(data)
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPerspectives()
  }, [loadPerspectives])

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

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Objective Builder</h1>
        <p className="text-sm text-gray-500">
          Define perspectives, objectives, and tasks for the review cycle
        </p>
      </div>

      {disabled && (
        <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-700">
          The review cycle is no longer in draft. Editing is disabled.
        </div>
      )}

      <div className="space-y-4">
        {perspectives.map((persp) => (
          <PerspectiveCard
            key={persp.id}
            perspective={persp}
            onUpdate={handleUpdatePerspective}
            onDelete={handleDeletePerspective}
            disabled={disabled}
          />
        ))}
      </div>

      <WeightageBar items={perspectives} />

      {!disabled && (
        <button
          onClick={handleAddPerspective}
          className="mt-4 w-full rounded-xl border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-gray-400 hover:text-gray-700"
        >
          + Add Perspective
        </button>
      )}
    </div>
  )
}
