import StatusBadge from '../shared/StatusBadge'
import RatingInput from '../shared/RatingInput'

const STATUS_BARS = {
  not_started: 'bg-stone-300',
  in_progress: 'bg-amber-500',
  completed: 'bg-teal-600',
}

export default function TaskRow({ task, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCount }) {
  const status = reviewStatus || 'draft'
  const canEmployeeRate = isOwner && status === 'draft'
  const canManagerRate = isManager && status === 'in_review'
  const canSetFinal = isManager && status === 'in_review'
  const isSigned = status === 'signed_off'

  const showEmployeeRating = isOwner || status === 'in_review' || isSigned
  const showManagerRating = (isManager && status === 'in_review') || isSigned
  const showFinalRating = isSigned || (isManager && status === 'in_review')

  return (
    <div onClick={onOpenConversation}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-stone-200 bg-white transition-all hover:shadow-md hover:border-stone-300">
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${STATUS_BARS[task.status] || 'bg-stone-300'}`} />
      <div className="py-3 pl-4 pr-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-stone-800 truncate">{task.title}</h4>
              <StatusBadge status={task.status} />
            </div>
            <div className="mt-1 flex items-center gap-3 text-[11px] text-stone-400">
              <span className="font-medium">{task.weightage}% weight</span>
              {task.dueDate && (
                <span className="flex items-center gap-1">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                  {task.dueDate}
                </span>
              )}
              {commentCount > 0 && <span className="text-teal-600">{commentCount} comments</span>}
            </div>
          </div>
          <svg className="h-4 w-4 shrink-0 text-stone-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        </div>
        {(showEmployeeRating || showManagerRating || showFinalRating) && (
          <div className="mt-2.5 flex items-center gap-5 border-t border-stone-100 pt-2.5" onClick={(e) => e.stopPropagation()}>
            {showEmployeeRating && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wide text-stone-400">Self</span>
                <RatingInput value={task.employeeRating} onChange={(v) => onRate(task.id, 'employee', v)} disabled={!canEmployeeRate} />
              </div>
            )}
            {showManagerRating && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wide text-stone-400">Mgr</span>
                <RatingInput value={task.managerRating} onChange={(v) => onRate(task.id, 'manager', v)} disabled={!canManagerRate} />
              </div>
            )}
            {showFinalRating && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wide text-stone-400">Final</span>
                <RatingInput value={task.finalRating} onChange={(v) => onRate(task.id, 'final', v)} disabled={!canSetFinal} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
