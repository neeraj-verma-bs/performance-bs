import { useState } from 'react'

export default function RatingInput({ value, onChange, disabled = false }) {
  const [error, setError] = useState('')

  function handleChange(e) {
    const raw = e.target.value
    if (raw === '') {
      setError('')
      onChange(null)
      return
    }
    const num = Number(raw)
    if (!Number.isInteger(num) || num < 1 || num > 5) {
      setError('Rating must be 1-5')
      return
    }
    setError('')
    onChange(num)
  }

  return (
    <div className="inline-flex flex-col">
      <input
        type="number"
        min={1}
        max={5}
        step={1}
        value={value ?? ''}
        onChange={handleChange}
        disabled={disabled}
        className="w-14 rounded-lg bg-gray-50 px-2 py-1 text-center text-sm font-medium ring-1 ring-inset ring-gray-200 transition focus:bg-white focus:ring-orange-300 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 disabled:ring-gray-100"
        placeholder="1-5"
      />
      {error && <span className="mt-0.5 text-xs text-red-500">{error}</span>}
    </div>
  )
}
