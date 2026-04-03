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
    <tr onClick={onOpenConversation} className="group cursor-pointer transition hover:bg-indigo-50/30 [&>td]:border-b [&>td]:border-gray-100/80 last:[&>td]:border-b-0">
      <td className="py-3 pr-3 pl-4">
        <span className="text-sm font-medium text-gray-800">{task.title}</span>
      </td>
      <td className="py-3 px-3"><StatusBadge status={task.status} /></td>
      <td className="py-3 px-3 text-xs text-gray-400">{task.weightage}%</td>
      <td className="py-3 px-3 text-xs text-gray-400">{task.dueDate || '—'}</td>
      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
        {showEmployeeRating && <RatingInput value={task.employeeRating} onChange={(v) => onRate(task.id, 'employee', v)} disabled={!canEmployeeRate} />}
      </td>
      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
        {showManagerRating && <RatingInput value={task.managerRating} onChange={(v) => onRate(task.id, 'manager', v)} disabled={!canManagerRate} />}
      </td>
      <td className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
        {showFinalRating && <RatingInput value={task.finalRating} onChange={(v) => onRate(task.id, 'final', v)} disabled={!canSetFinal} />}
      </td>
      <td className="py-3 pl-3 text-right">
        {commentCount > 0 && <span className="text-xs text-indigo-400">{commentCount}</span>}
        <svg className="ml-1 inline h-3.5 w-3.5 text-gray-300 opacity-0 transition group-hover:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
      </td>
    </tr>
  )
}
