import { Outlet, Navigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

export default function AppShell() {
  const { currentUser } = useAuth()
  const basePath = useBasePath()

  if (!currentUser) return <Navigate to={`${basePath}/login`} replace />

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
