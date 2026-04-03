import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import { ReviewCycleProvider } from './contexts/ReviewCycleContext'
import LoginPage from './components/auth/LoginPage'
import AppShell from './components/layout/AppShell'
import ObjectiveBuilder from './components/admin/ObjectiveBuilder'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReviewCycleProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<AppShell />}>
              <Route path="/admin/objectives" element={<ObjectiveBuilder />} />
              <Route path="/employee/:employeeId/review" element={<div>Employee Dashboard (coming soon)</div>} />
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </ReviewCycleProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
