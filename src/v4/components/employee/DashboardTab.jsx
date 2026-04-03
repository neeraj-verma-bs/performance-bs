import ScoreDonut from './ScoreDonut'
import TaskStatusChart from './TaskStatusChart'
import CommentsFeed from './CommentsFeed'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardTab({ employee, perspectives, objectivesByPerspId, tasksByObjectiveId, tasks, employeeId, onOpenTask, cycle }) {
  return (
    <div style={{ fontFamily: 'Sora, sans-serif' }}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{getGreeting()}, {employee.name.split(' ')[0]} 👋</h1>
        <p className="mt-1 text-sm text-gray-400">Here's your performance overview for {cycle?.label}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <ScoreDonut perspectives={perspectives} objectivesByPerspId={objectivesByPerspId} tasksByObjectiveId={tasksByObjectiveId} />
        <TaskStatusChart tasks={tasks} />
        <div className="col-span-2">
          <CommentsFeed employeeId={employeeId} onOpenTask={onOpenTask} />
        </div>
      </div>
    </div>
  )
}
