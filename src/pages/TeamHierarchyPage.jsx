import { useAuth } from '../contexts/AuthContext'
import HierarchyView from './HierarchyView'

export default function TeamHierarchyPage() {
  const { currentUser } = useAuth()

  if (!currentUser) return null

  return (
    <div className="-m-6 -mb-6">
      <HierarchyView key={currentUser.id} scopeUserId={currentUser.id} />
    </div>
  )
}
