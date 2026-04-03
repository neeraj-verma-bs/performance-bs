import ObjectiveBlock from './ObjectiveBlock'

export default function PerspectiveBlock({ perspective, objectives, tasksByObjectiveId, reviewStatus, isOwner, isManager, onRate, onOpenConversation, commentCounts }) {
  return (
    <div className="animate-fade-up rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400" />
          <h3 className="font-semibold tracking-tight text-gray-900">{perspective.title}</h3>
        </div>
        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-600 ring-1 ring-inset ring-indigo-200">
          {perspective.weightage}%
        </span>
      </div>
      <div className="divide-y divide-gray-100 border-t border-gray-50 px-5">
        {objectives.map((obj) => (
          <ObjectiveBlock
            key={obj.id} objective={obj} tasks={tasksByObjectiveId[obj.id] || []}
            reviewStatus={reviewStatus} isOwner={isOwner} isManager={isManager} onRate={onRate}
            onOpenConversation={onOpenConversation} commentCounts={commentCounts}
          />
        ))}
      </div>
    </div>
  )
}
