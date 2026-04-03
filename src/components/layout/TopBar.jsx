import { useAuth } from '../../contexts/AuthContext'
import { useReviewCycle } from '../../contexts/ReviewCycleContext'
import StatusBadge from '../shared/StatusBadge'

export default function TopBar() {
  const { currentUser } = useAuth()
  const { activeCycle } = useReviewCycle()

  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-3">
        {activeCycle && (
          <>
            <span className="text-sm font-medium text-gray-700">{activeCycle.label}</span>
            <StatusBadge status={activeCycle.status} />
          </>
        )}
      </div>
      <div className="flex items-center gap-3">
        {currentUser && (
          <>
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="h-8 w-8 rounded-full"
            />
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{currentUser.name}</div>
              <div className="text-xs capitalize text-gray-400">{currentUser.role}</div>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
