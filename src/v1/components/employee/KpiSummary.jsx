import ProgressRing from '../shared/ProgressRing'

export default function KpiSummary({ overallScore, objectivesCompleted, tasksCompleted, totalTasks, pendingReviews }) {
  const scoreVal = overallScore ?? 0
  const taskPct = totalTasks > 0 ? Math.round((tasksCompleted / totalTasks) * 100) : 0

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 stagger">
      {/* Overall Score */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-4">
          <ProgressRing value={scoreVal} max={5} color="#f97316" />
          <div>
            <div className="text-xs font-medium tracking-wide text-gray-400 uppercase">Score</div>
            <div className="text-2xl font-bold text-gray-900">{overallScore != null ? overallScore.toFixed(1) : '—'}<span className="text-sm font-normal text-gray-400">/5</span></div>
          </div>
        </div>
        <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-orange-50" />
      </div>

      {/* Objectives */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-4">
          <ProgressRing value={objectivesCompleted} max={100} color="#0d9488" />
          <div>
            <div className="text-xs font-medium tracking-wide text-gray-400 uppercase">Objectives</div>
            <div className="text-2xl font-bold text-gray-900">{objectivesCompleted}<span className="text-sm font-normal text-gray-400">%</span></div>
          </div>
        </div>
        <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-teal-50" />
      </div>

      {/* Tasks */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-4">
          <ProgressRing value={taskPct} max={100} color="#6366f1" />
          <div>
            <div className="text-xs font-medium tracking-wide text-gray-400 uppercase">Tasks</div>
            <div className="text-2xl font-bold text-gray-900">{tasksCompleted}<span className="text-sm font-normal text-gray-400">/{totalTasks}</span></div>
          </div>
        </div>
        <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-indigo-50" />
      </div>

      {/* Pending */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-amber-50">
            <span className="text-xl font-bold text-amber-600">{pendingReviews}</span>
          </div>
          <div>
            <div className="text-xs font-medium tracking-wide text-gray-400 uppercase">Pending</div>
            <div className="text-sm text-gray-500">task{pendingReviews !== 1 ? 's' : ''} unrated</div>
          </div>
        </div>
        <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-amber-50" />
      </div>
    </div>
  )
}
