import { useState } from 'react'
import TaskChecklistRow from './TaskChecklistRow'
import { computeObjectiveScore } from '../../../services/scoring'

export default function AccordionObjective({ objective, tasks, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCounts }) {
  const [expanded, setExpanded] = useState(false)
  const score = computeObjectiveScore(tasks)

  return (
    <div style={{ fontFamily: 'Sora, sans-serif' }}>
      <button onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-gray-50">
        <svg className={`h-3.5 w-3.5 shrink-0 text-gray-400 transition ${expanded ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        <span className="flex-1 text-sm font-semibold text-gray-800">{objective.title}</span>
        {objective.target && (
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">{objective.target}</span>
        )}
        <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">{objective.weightage}%</span>
        {score != null && <span className="text-sm font-bold text-emerald-700">{score.toFixed(1)}</span>}
      </button>
      {expanded && (
        <div className="ml-6 mt-1 rounded-xl bg-white ring-1 ring-gray-100">
          {tasks.map((task, i) => (
            <TaskChecklistRow key={task.id} task={task} reviewStatus={reviewStatus} isOwner={isOwner} isManager={isManager}
              onRate={onRate} onOpenConversation={() => onOpenConversation(task)} commentCount={commentCounts[task.id] || 0}
              isLast={i === tasks.length - 1} />
          ))}
        </div>
      )}
    </div>
  )
}
