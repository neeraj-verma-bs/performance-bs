import AccordionObjective from './AccordionObjective'

const BORDER_COLORS = ['border-l-emerald-600', 'border-l-emerald-400', 'border-l-emerald-300', 'border-l-green-400']

export default function ObjectivesTab({ perspectives, objectives, tasksByObjectiveId, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCounts, departmentName }) {
  const objectivesByPerspId = {}
  for (const obj of objectives) {
    if (!objectivesByPerspId[obj.perspectiveId]) objectivesByPerspId[obj.perspectiveId] = []
    objectivesByPerspId[obj.perspectiveId].push(obj)
  }

  if (objectives.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white px-6 py-14 text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50">
          <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
        </div>
        <h3 className="mt-3 text-sm font-semibold text-gray-700">No objectives configured</h3>
        <p className="mt-1 text-xs text-gray-400">{departmentName} department doesn&apos;t have objectives yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4" style={{ fontFamily: 'Sora, sans-serif' }}>
      {perspectives.map((persp, i) => {
        const perspObjs = objectivesByPerspId[persp.id] || []
        if (perspObjs.length === 0) return null
        return (
          <div key={persp.id} className={`rounded-2xl border border-gray-200 border-l-[3px] bg-white ${BORDER_COLORS[i % BORDER_COLORS.length]}`}>
            <div className="flex items-center justify-between px-5 py-3">
              <h3 className="text-sm font-bold text-gray-800">{persp.title}</h3>
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">{persp.weightage}%</span>
            </div>
            <div className="border-t border-gray-100 px-2 py-1">
              {perspObjs.map((obj) => (
                <AccordionObjective key={obj.id} objective={obj} tasks={tasksByObjectiveId[obj.id] || []}
                  reviewStatus={reviewStatus} isOwner={isOwner} isManager={isManager} onRate={onRate}
                  onOpenConversation={onOpenConversation} commentCounts={commentCounts} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
