const COLORS = [
  'bg-orange-400', 'bg-amber-400', 'bg-teal-400', 'bg-indigo-400',
  'bg-rose-400', 'bg-sky-400', 'bg-emerald-400', 'bg-violet-400',
]

export default function WeightageBar({ items, labelKey = 'title', weightKey = 'weightage' }) {
  const total = items.reduce((sum, item) => sum + (item[weightKey] || 0), 0)
  const isValid = total === 100
  const isEmpty = items.length === 0

  if (isEmpty) return null

  return (
    <div className="mt-4 rounded-xl bg-gray-50/80 p-3 ring-1 ring-gray-100">
      <div className="flex h-2.5 overflow-hidden rounded-full bg-gray-200/60">
        {items.map((item, i) => (
          <div
            key={item.id || i}
            className={`${isValid ? COLORS[i % COLORS.length] : 'bg-amber-300'} transition-all duration-500 first:rounded-l-full last:rounded-r-full`}
            style={{ width: `${item[weightKey]}%` }}
            title={`${item[labelKey]}: ${item[weightKey]}%`}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {items.map((item, i) => (
            <span key={item.id || i} className="flex items-center gap-1.5 text-[10px] text-gray-500">
              <span className={`h-1.5 w-1.5 rounded-full ${isValid ? COLORS[i % COLORS.length] : 'bg-amber-300'}`} />
              {item[labelKey]} ({item[weightKey]}%)
            </span>
          ))}
        </div>
        <span className={`text-xs font-bold ${isValid ? 'text-emerald-600' : 'text-amber-600'}`}>
          {isValid ? '100%' : `${total}%`}
          {!isValid && <span className="ml-1 font-normal text-amber-400">/ 100%</span>}
        </span>
      </div>
    </div>
  )
}
