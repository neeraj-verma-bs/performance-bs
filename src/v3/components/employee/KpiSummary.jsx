export default function KpiSummary({ overallScore, objectivesCompleted, tasksCompleted, totalTasks, pendingReviews }) {
  return (
    <div className="grid grid-cols-4 gap-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
      <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200/50">
        <p className="text-xs font-medium text-indigo-200">Overall Score</p>
        <p className="mt-2 text-5xl font-bold">{overallScore != null ? overallScore.toFixed(1) : '—'}</p>
        <p className="mt-1 text-sm text-indigo-200">out of 5</p>
      </div>
      <div className="rounded-3xl bg-white/60 p-6 shadow-sm backdrop-blur-sm ring-1 ring-white/80">
        <p className="text-xs font-medium text-gray-400">Objectives</p>
        <p className="mt-2 text-5xl font-bold text-gray-800">{objectivesCompleted}<span className="text-2xl text-gray-300">%</span></p>
        <div className="mt-3 h-1.5 w-full rounded-full bg-gray-100">
          <div className="h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-violet-400" style={{ width: `${objectivesCompleted}%` }} />
        </div>
      </div>
      <div className="rounded-3xl bg-white/60 p-6 shadow-sm backdrop-blur-sm ring-1 ring-white/80">
        <p className="text-xs font-medium text-gray-400">Tasks</p>
        <p className="mt-2 text-5xl font-bold text-gray-800">{tasksCompleted}<span className="text-2xl text-gray-300">/{totalTasks}</span></p>
        <div className="mt-3 h-1.5 w-full rounded-full bg-gray-100">
          <div className="h-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" style={{ width: `${totalTasks > 0 ? (tasksCompleted/totalTasks)*100 : 0}%` }} />
        </div>
      </div>
      <div className="rounded-3xl bg-white/60 p-6 shadow-sm backdrop-blur-sm ring-1 ring-white/80">
        <p className="text-xs font-medium text-gray-400">Unrated</p>
        <p className="mt-2 text-5xl font-bold text-amber-500">{pendingReviews}</p>
        <p className="mt-1 text-sm text-gray-400">tasks pending</p>
      </div>
    </div>
  )
}
