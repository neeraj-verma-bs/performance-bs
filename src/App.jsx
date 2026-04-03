import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import { ReviewCycleProvider } from './contexts/ReviewCycleContext'
import LoginPage from './components/auth/LoginPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReviewCycleProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </ReviewCycleProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
