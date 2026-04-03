import StatusBadge from '../shared/StatusBadge'
import RatingInput from '../shared/RatingInput'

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
    <div
      onClick={onOpenConversation}
      className="group cursor-pointer rounded-xl bg-white px-4 py-3 ring-1 ring-gray-100 transition-all duration-150 hover:shadow-sm hover:ring-gray-200"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-sm font-medium text-gray-700 truncate">{task.title}</span>
          <StatusBadge status={task.status} />
        </div>
        <div className="flex shrink-0 items-center gap-2.5 text-xs text-gray-400">
          <span className="rounded bg-gray-50 px-1.5 py-0.5 font-medium">{task.weightage}%</span>
          {task.dueDate && <span>{task.dueDate}</span>}
          {commentCount > 0 && (
            <span className="inline-flex items-center gap-1 text-blue-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
              {commentCount}
            </span>
          )}
          <svg className="h-3.5 w-3.5 text-gray-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        </div>
      </div>

      {(showEmployeeRating || showManagerRating || showFinalRating) && (
        <div className="mt-2.5 flex items-center gap-5 border-t border-gray-50 pt-2.5" onClick={(e) => e.stopPropagation()}>
          {showEmployeeRating && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-gray-400">Self</span>
              <RatingInput value={task.employeeRating} onChange={(val) => onRate(task.id, 'employee', val)} disabled={!canEmployeeRate} />
            </div>
          )}
          {showManagerRating && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-gray-400">Manager</span>
              <RatingInput value={task.managerRating} onChange={(val) => onRate(task.id, 'manager', val)} disabled={!canManagerRate} />
            </div>
          )}
          {showFinalRating && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-gray-400">Final</span>
              <RatingInput value={task.finalRating} onChange={(val) => onRate(task.id, 'final', val)} disabled={!canSetFinal} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
