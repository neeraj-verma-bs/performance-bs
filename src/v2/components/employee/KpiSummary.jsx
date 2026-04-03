import ProgressRing from '../shared/ProgressRing'

export default function KpiSummary({ overallScore, objectivesCompleted, tasksCompleted, totalTasks, pendingReviews }) {
  const scoreVal = overallScore ?? 0
  const taskPct = totalTasks > 0 ? Math.round((tasksCompleted / totalTasks) * 100) : 0

  return (
    <div className="grid grid-cols-12 gap-3">
      {/* Large score card - spans 5 cols */}
      <div className="col-span-12 md:col-span-5 rounded-2xl bg-stone-900 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-stone-400">Overall Score</p>
            <p className="mt-2 font-serif text-5xl font-bold italic" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {overallScore != null ? overallScore.toFixed(1) : '—'}
            </p>
            <p className="mt-1 text-sm text-stone-500">out of 5.0</p>
          </div>
          <ProgressRing value={scoreVal} max={5} color="#14b8a6" />
        </div>
      </div>
      {/* 3 smaller metric cards */}
      <div className="col-span-4 md:col-span-2 rounded-2xl border border-stone-200 bg-white p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Objectives</p>
        <p className="mt-2 text-3xl font-bold text-stone-800">{objectivesCompleted}<span className="text-lg text-stone-400">%</span></p>
        <div className="mt-2 h-1 w-full rounded-full bg-stone-100">
          <div className="h-1 rounded-full bg-teal-500 transition-all" style={{ width: `${objectivesCompleted}%` }} />
        </div>
      </div>
      <div className="col-span-4 md:col-span-3 rounded-2xl border border-stone-200 bg-white p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Tasks Done</p>
        <p className="mt-2 text-3xl font-bold text-stone-800">{tasksCompleted}<span className="text-lg text-stone-400">/{totalTasks}</span></p>
        <div className="mt-2 h-1 w-full rounded-full bg-stone-100">
          <div className="h-1 rounded-full bg-amber-500 transition-all" style={{ width: `${taskPct}%` }} />
        </div>
      </div>
      <div className="col-span-4 md:col-span-2 rounded-2xl border border-stone-200 bg-white p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Pending</p>
        <p className="mt-2 text-3xl font-bold text-amber-700">{pendingReviews}</p>
        <p className="mt-1 text-[11px] text-stone-400">tasks unrated</p>
      </div>
    </div>
  )
}
