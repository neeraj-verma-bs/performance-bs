/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const AUTH_KEY = 'bigstep_current_user'

function loadUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(loadUser)

  function login(user) {
    setCurrentUser(user)
    localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  }

  function logout() {
    setCurrentUser(null)
    localStorage.removeItem(AUTH_KEY)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
