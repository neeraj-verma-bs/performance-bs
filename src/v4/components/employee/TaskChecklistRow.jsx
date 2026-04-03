import RatingInput from '../shared/RatingInput'

const DOT_COLORS = { not_started: 'bg-gray-300', in_progress: 'bg-amber-500', completed: 'bg-emerald-500' }

export default function TaskChecklistRow({ task, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCount, isLast }) {
  const status = reviewStatus || 'draft'
  const canEmployeeRate = isOwner && status === 'draft'
  const canManagerRate = isManager && status === 'in_review'
  const canSetFinal = isManager && status === 'in_review'
  const isSigned = status === 'signed_off'

  const showSelf = isOwner || status === 'in_review' || isSigned
  const showMgr = (isManager && status === 'in_review') || isSigned
  const showFinal = isSigned || (isManager && status === 'in_review')

  return (
    <div onClick={onOpenConversation}
      className={`group flex items-center gap-3 cursor-pointer px-3 py-2.5 transition hover:bg-emerald-50/40 ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${DOT_COLORS[task.status] || 'bg-gray-300'}`} />
      <span className="min-w-0 flex-1 text-sm text-gray-700 truncate">{task.title}</span>
      <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-500">{task.weightage}%</span>
      {task.dueDate && <span className="shrink-0 text-[10px] text-gray-400">{task.dueDate}</span>}
      {commentCount > 0 && <span className="shrink-0 text-[10px] text-emerald-500">{commentCount}</span>}
      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        {showSelf && <RatingInput value={task.employeeRating} onChange={(v) => onRate(task.id, 'employee', v)} disabled={!canEmployeeRate} />}
        {showMgr && <RatingInput value={task.managerRating} onChange={(v) => onRate(task.id, 'manager', v)} disabled={!canManagerRate} />}
        {showFinal && <RatingInput value={task.finalRating} onChange={(v) => onRate(task.id, 'final', v)} disabled={!canSetFinal} />}
      </div>
      <svg className="h-3.5 w-3.5 shrink-0 text-gray-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
    </div>
  )
}
