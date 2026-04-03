import StatusBadge from '../shared/StatusBadge'
import RatingInput from '../shared/RatingInput'

export default function TaskRow({ task, cycleStatus, userRole, onRate, onOpenConversation, commentCount }) {
  const canEmployeeRate = userRole === 'employee' && cycleStatus === 'draft'
  const canManagerRate = userRole === 'manager' && cycleStatus === 'in_review'
  const canSetFinal = userRole === 'manager' && cycleStatus === 'in_review'
  const isSigned = cycleStatus === 'signed_off'

  const showEmployeeRating = userRole === 'employee' || cycleStatus === 'in_review' || isSigned
  const showManagerRating = (userRole === 'manager' && cycleStatus === 'in_review') || isSigned
  const showFinalRating = isSigned || (userRole === 'manager' && cycleStatus === 'in_review')

  return (
    <div
      onClick={onOpenConversation}
      className="cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-3 transition hover:border-gray-300 hover:shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">{task.title}</span>
          <StatusBadge status={task.status} />
          <span className="text-xs text-gray-400">{task.weightage}%</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {task.dueDate && <span>{task.dueDate}</span>}
          {commentCount > 0 && <span>💬 {commentCount}</span>}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-6" onClick={(e) => e.stopPropagation()}>
        {showEmployeeRating && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Self:</span>
            <RatingInput value={task.employeeRating} onChange={(val) => onRate(task.id, 'employee', val)} disabled={!canEmployeeRate} />
          </div>
        )}
        {showManagerRating && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Manager:</span>
            <RatingInput value={task.managerRating} onChange={(val) => onRate(task.id, 'manager', val)} disabled={!canManagerRate} />
          </div>
        )}
        {showFinalRating && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Final:</span>
            <RatingInput value={task.finalRating} onChange={(val) => onRate(task.id, 'final', val)} disabled={!canSetFinal} />
          </div>
        )}
      </div>
    </div>
  )
}
