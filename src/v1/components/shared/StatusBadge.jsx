const VARIANTS = {
  not_started: { label: 'Not Started', dot: 'bg-gray-400', bg: 'bg-gray-50 text-gray-600 ring-gray-200' },
  in_progress: { label: 'In Progress', dot: 'bg-blue-500', bg: 'bg-blue-50 text-blue-700 ring-blue-200' },
  completed: { label: 'Completed', dot: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  draft: { label: 'Draft', dot: 'bg-amber-400', bg: 'bg-amber-50 text-amber-700 ring-amber-200' },
  in_review: { label: 'In Review', dot: 'bg-violet-500', bg: 'bg-violet-50 text-violet-700 ring-violet-200' },
  signed_off: { label: 'Signed Off', dot: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
}

export default function StatusBadge({ status }) {
  const variant = VARIANTS[status] || { label: status, dot: 'bg-gray-400', bg: 'bg-gray-50 text-gray-600 ring-gray-200' }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${variant.bg}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${variant.dot}`} />
      {variant.label}
    </span>
  )
}
