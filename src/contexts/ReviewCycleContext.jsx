/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react'
import { getReviewCycles } from '../services/api'

const ReviewCycleContext = createContext(null)

export function ReviewCycleProvider({ children }) {
  const [activeCycle, setActiveCycle] = useState(null)

  useEffect(() => {
    getReviewCycles().then((data) => {
      setActiveCycle(data[0] || null)
    })
  }, [])

  return (
    <ReviewCycleContext.Provider value={{ activeCycle }}>
      {children}
    </ReviewCycleContext.Provider>
  )
}

export function useReviewCycle() {
  const context = useContext(ReviewCycleContext)
  if (!context) throw new Error('useReviewCycle must be used within ReviewCycleProvider')
  return context
}
