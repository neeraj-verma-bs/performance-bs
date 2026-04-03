export default function KpiSummary({ overallScore, objectivesCompleted, tasksCompleted, totalTasks, pendingReviews }) {
  const cards = [
    { label: 'Overall Score', value: overallScore != null ? `${overallScore.toFixed(2)} / 5` : '—', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Objectives Completed', value: `${objectivesCompleted}%`, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Tasks Completed', value: `${tasksCompleted} / ${totalTasks}`, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Pending Reviews', value: pendingReviews, color: 'text-amber-600', bg: 'bg-amber-50' },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className={`rounded-xl ${card.bg} p-4`}>
          <div className="text-xs font-medium text-gray-500">{card.label}</div>
          <div className={`mt-1 text-2xl font-bold ${card.color}`}>{card.value}</div>
        </div>
      ))}
    </div>
  )
}
