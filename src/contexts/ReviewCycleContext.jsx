/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getReviewCycles } from '../services/api'

const ReviewCycleContext = createContext(null)

export function ReviewCycleProvider({ children }) {
  const [cycles, setCycles] = useState([])
  const [activeCycle, setActiveCycle] = useState(null)

  const refresh = useCallback(async () => {
    const data = await getReviewCycles()
    setCycles(data)
    if (activeCycle) {
      const updated = data.find((c) => c.id === activeCycle.id)
      setActiveCycle(updated || data[0] || null)
    } else {
      setActiveCycle(data[0] || null)
    }
  }, [activeCycle])

  useEffect(() => {
    getReviewCycles().then((data) => {
      setCycles(data)
      setActiveCycle(data[0] || null)
    })
  }, [])

  return (
    <ReviewCycleContext.Provider value={{ cycles, activeCycle, setActiveCycle, refresh }}>
      {children}
    </ReviewCycleContext.Provider>
  )
}

export function useReviewCycle() {
  const context = useContext(ReviewCycleContext)
  if (!context) throw new Error('useReviewCycle must be used within ReviewCycleProvider')
  return context
}
