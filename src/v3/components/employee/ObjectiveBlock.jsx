import TaskRow from './TaskRow'
import { computeObjectiveScore, computeObjectiveEmployeeScore, computeObjectiveManagerScore } from '../../../services/scoring'

export default function ObjectiveBlock({ objective, tasks, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCounts }) {
  const effectiveScore = computeObjectiveScore(tasks)
  const employeeScore = computeObjectiveEmployeeScore(tasks)
  const managerScore = computeObjectiveManagerScore(tasks)

  return (
    <div className="py-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-gray-800" style={{ fontFamily: 'Outfit, sans-serif' }}>{objective.title}</h4>
          <p className="text-xs text-gray-400">{objective.description}</p>
        </div>
        <div className="flex items-center gap-3 text-right">
          <span className="rounded-lg bg-white/60 px-2 py-0.5 text-xs font-semibold text-gray-500 backdrop-blur-sm ring-1 ring-white/80">{objective.weightage}%</span>
          {effectiveScore != null && <span className="text-sm font-bold text-indigo-600">{effectiveScore.toFixed(2)}/5</span>}
          {effectiveScore == null && employeeScore != null && <span className="text-[11px] text-gray-400">Self: {employeeScore.toFixed(2)}</span>}
          {effectiveScore == null && managerScore != null && <span className="text-[11px] text-gray-400">Mgr: {managerScore.toFixed(2)}</span>}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white/60 backdrop-blur-sm ring-1 ring-white/80">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <th className="py-2 pr-3 pl-4 font-semibold">Task</th>
              <th className="py-2 px-3 font-semibold">Status</th>
              <th className="py-2 px-3 font-semibold">Weight</th>
              <th className="py-2 px-3 font-semibold">Due</th>
              <th className="py-2 px-3 font-semibold">Self</th>
              <th className="py-2 px-3 font-semibold">Mgr</th>
              <th className="py-2 px-3 font-semibold">Final</th>
              <th className="py-2 pl-3 font-semibold"></th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} reviewStatus={reviewStatus} isOwner={isOwner} isManager={isManager}
                onRate={onRate} onOpenConversation={() => onOpenConversation(task)} commentCount={commentCounts[task.id] || 0} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
