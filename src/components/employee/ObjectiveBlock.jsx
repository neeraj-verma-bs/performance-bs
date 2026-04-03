import TaskRow from './TaskRow'
import { computeObjectiveScore, computeObjectiveEmployeeScore, computeObjectiveManagerScore } from '../../services/scoring'

export default function ObjectiveBlock({ objective, tasks, cycleStatus, userRole, onRate, onOpenConversation, commentCounts }) {
  const effectiveScore = computeObjectiveScore(tasks)
  const employeeScore = computeObjectiveEmployeeScore(tasks)
  const managerScore = computeObjectiveManagerScore(tasks)

  return (
    <div className="rounded-lg border border-gray-100 bg-gray-50/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-800">{objective.title}</h4>
          <p className="text-xs text-gray-500">{objective.description}</p>
          {objective.target && (
            <span className="mt-1 inline-block rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              Target: {objective.target}
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400">{objective.weightage}%</span>
          <div className="mt-1 space-y-0.5">
            {effectiveScore != null && (
              <div className="text-sm font-semibold text-blue-600">{effectiveScore.toFixed(2)}/5</div>
            )}
            {effectiveScore == null && employeeScore != null && (
              <div className="text-xs text-gray-500">Self: {employeeScore.toFixed(2)}</div>
            )}
            {effectiveScore == null && managerScore != null && (
              <div className="text-xs text-gray-500">Mgr: {managerScore.toFixed(2)}</div>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskRow
            key={task.id} task={task} cycleStatus={cycleStatus} userRole={userRole}
            onRate={onRate} onOpenConversation={() => onOpenConversation(task)}
            commentCount={commentCounts[task.id] || 0}
          />
        ))}
      </div>
    </div>
  )
}
