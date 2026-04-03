export default function WeightageBar({ items, labelKey = 'title', weightKey = 'weightage' }) {
  const total = items.reduce((sum, item) => sum + (item[weightKey] || 0), 0)
  const isValid = total === 100
  const isEmpty = items.length === 0

  if (isEmpty) return null

  return (
    <div className="mt-2">
      <div className="flex h-2 overflow-hidden rounded-full bg-gray-200">
        {items.map((item, i) => (
          <div
            key={item.id || i}
            className={`${isValid ? 'bg-blue-500' : 'bg-amber-400'} transition-all`}
            style={{ width: `${item[weightKey]}%` }}
            title={`${item[labelKey]}: ${item[weightKey]}%`}
          />
        ))}
      </div>
      <div className="mt-1 text-xs">
        {isValid ? (
          <span className="text-green-600">Total: {total}%</span>
        ) : (
          <span className="text-amber-600">Total: {total}% (must equal 100%)</span>
        )}
      </div>
    </div>
  )
}
