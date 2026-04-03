const VARIANTS = {
  not_started: { label: 'Not Started', dot: 'bg-gray-400', bg: 'bg-gray-50 text-gray-600 ring-gray-200' },
  in_progress: { label: 'In Progress', dot: 'bg-amber-500', bg: 'bg-amber-50 text-amber-700 ring-amber-200' },
  completed: { label: 'Completed', dot: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  draft: { label: 'Draft', dot: 'bg-amber-400', bg: 'bg-amber-50 text-amber-700 ring-amber-200' },
  in_review: { label: 'In Review', dot: 'bg-blue-500', bg: 'bg-blue-50 text-blue-700 ring-blue-200' },
  signed_off: { label: 'Signed Off', dot: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
}

export default function StatusBadge({ status }) {
  const v = VARIANTS[status] || { label: status, dot: 'bg-gray-400', bg: 'bg-gray-50 text-gray-600 ring-gray-200' }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${v.bg}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${v.dot}`} />{v.label}
    </span>
  )
}
