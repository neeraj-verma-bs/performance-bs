import ObjectiveBlock from './ObjectiveBlock'

export default function PerspectiveBlock({ perspective, objectives, tasksByObjectiveId, cycleStatus, userRole, onRate, onOpenConversation, commentCounts }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
        <h3 className="font-semibold text-gray-900">{perspective.title}</h3>
        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
          {perspective.weightage}%
        </span>
      </div>
      <div className="space-y-3 p-4">
        {objectives.map((obj) => (
          <ObjectiveBlock
            key={obj.id} objective={obj} tasks={tasksByObjectiveId[obj.id] || []}
            cycleStatus={cycleStatus} userRole={userRole} onRate={onRate}
            onOpenConversation={onOpenConversation} commentCounts={commentCounts}
          />
        ))}
      </div>
    </div>
  )
}
