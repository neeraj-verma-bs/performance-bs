import { useState } from 'react'

export default function RatingInput({ value, onChange, disabled = false }) {
  const [error, setError] = useState('')

  function handleChange(e) {
    const raw = e.target.value
    if (raw === '') { setError(''); onChange(null); return }
    const num = Number(raw)
    if (!Number.isInteger(num) || num < 1 || num > 5) { setError('1-5'); return }
    setError(''); onChange(num)
  }

  return (
    <div className="inline-flex flex-col">
      <input type="number" min={1} max={5} step={1} value={value ?? ''} onChange={handleChange} disabled={disabled} placeholder="—"
        className="w-12 rounded-lg bg-gray-50 px-1.5 py-1 text-center text-sm font-medium ring-1 ring-inset ring-gray-200 transition focus:bg-white focus:ring-emerald-400 focus:outline-none disabled:bg-gray-50 disabled:text-gray-300 disabled:ring-gray-100" />
      {error && <span className="mt-0.5 text-[9px] text-red-500">{error}</span>}
    </div>
  )
}
