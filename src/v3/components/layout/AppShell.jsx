import { Outlet, Navigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import Sidebar from './Sidebar'

export default function AppShell() {
  const { currentUser } = useAuth()

  if (!currentUser) return <Navigate to="/v3/login" replace />

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50/50 to-pink-50/30">
      <div className="fixed inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/2 h-72 w-72 rounded-full bg-pink-200/20 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 h-80 w-80 rounded-full bg-violet-200/20 blur-3xl" />
      </div>
      <Sidebar />
      <main className="ml-72 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}
