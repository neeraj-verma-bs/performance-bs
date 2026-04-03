import TaskRow from './TaskRow'
import { computeObjectiveScore, computeObjectiveEmployeeScore, computeObjectiveManagerScore } from '../../../services/scoring'

export default function ObjectiveBlock({ objective, tasks, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCounts }) {
  const effectiveScore = computeObjectiveScore(tasks)
  const employeeScore = computeObjectiveEmployeeScore(tasks)
  const managerScore = computeObjectiveManagerScore(tasks)

  return (
    <div className="rounded-xl bg-gray-50/80 p-4 ring-1 ring-gray-100">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-gray-800">{objective.title}</h4>
          <p className="mt-0.5 text-xs text-gray-400 leading-relaxed">{objective.description}</p>
          {objective.target && (
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-gray-500 ring-1 ring-inset ring-gray-200">
              <svg className="h-3 w-3 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" /></svg>
              {objective.target}
            </span>
          )}
        </div>
        <div className="text-right shrink-0">
          <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-gray-500 ring-1 ring-inset ring-gray-200">
            {objective.weightage}%
          </span>
          <div className="mt-1.5 space-y-0.5">
            {effectiveScore != null && (
              <div className="text-sm font-bold text-orange-600">{effectiveScore.toFixed(2)}<span className="text-xs font-normal text-gray-400">/5</span></div>
            )}
            {effectiveScore == null && employeeScore != null && (
              <div className="text-[11px] text-gray-400">Self: <span className="font-semibold text-gray-600">{employeeScore.toFixed(2)}</span></div>
            )}
            {effectiveScore == null && managerScore != null && (
              <div className="text-[11px] text-gray-400">Mgr: <span className="font-semibold text-gray-600">{managerScore.toFixed(2)}</span></div>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskRow
            key={task.id} task={task} reviewStatus={reviewStatus} isOwner={isOwner} isManager={isManager}
            onRate={onRate} onOpenConversation={() => onOpenConversation(task)}
            commentCount={commentCounts[task.id] || 0}
          />
        ))}
      </div>
    </div>
  )
}
