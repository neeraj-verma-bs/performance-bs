export default function WeightageInput({ value, onChange, disabled = false }) {
  function handleChange(e) {
    const raw = e.target.value
    if (raw === '') { onChange(0); return }
    const num = Number(raw)
    if (num < 0 || num > 100) return
    onChange(num)
  }

  return (
    <div className="inline-flex items-center gap-1">
      <input type="number" min={0} max={100} value={value} onChange={handleChange} disabled={disabled}
        className="w-14 rounded-lg bg-gray-50 px-2 py-1 text-center text-sm ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-emerald-400 focus:outline-none disabled:bg-gray-50" />
      <span className="text-xs text-gray-400">%</span>
    </div>
  )
}
