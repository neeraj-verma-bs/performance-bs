const VARIANTS = {
  not_started: { label: 'Not Started', className: 'bg-gray-100 text-gray-600' },
  in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-700' },
  completed: { label: 'Completed', className: 'bg-green-100 text-green-700' },
  draft: { label: 'Draft', className: 'bg-yellow-100 text-yellow-700' },
  in_review: { label: 'In Review', className: 'bg-purple-100 text-purple-700' },
  signed_off: { label: 'Signed Off', className: 'bg-green-100 text-green-700' },
}

export default function StatusBadge({ status }) {
  const variant = VARIANTS[status] || { label: status, className: 'bg-gray-100 text-gray-600' }
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${variant.className}`}
    >
      {variant.label}
    </span>
  )
}
