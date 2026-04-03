export default function WeightageInput({ value, onChange, disabled = false }) {
  function handleChange(e) {
    const raw = e.target.value
    if (raw === '') {
      onChange(0)
      return
    }
    const num = Number(raw)
    if (num < 0 || num > 100) return
    onChange(num)
  }

  return (
    <div className="inline-flex items-center gap-1">
      <input
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
      />
      <span className="text-sm text-gray-500">%</span>
    </div>
  )
}
