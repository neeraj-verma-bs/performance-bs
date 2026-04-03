import StatusBadge from '../shared/StatusBadge'

export default function EmployeeHeader({ employee, manager, cycle, reviewStatus, departmentName }) {
  return (
    <div className="animate-fade-up relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-amber-300" />
      <div className="flex items-center gap-5 px-6 py-5">
        <img src={employee.avatarUrl} alt={employee.name} className="h-16 w-16 rounded-full ring-2 ring-orange-100 ring-offset-2" />
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">{employee.name}</h2>
          <p className="mt-0.5 text-sm text-gray-500">{employee.title}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1 rounded-md bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200">
              {departmentName || '—'}
            </span>
            {manager && (
              <span className="text-xs text-gray-400">
                Reports to <span className="font-medium text-gray-600">{manager.name}</span>
              </span>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          {cycle && (
            <div className="inline-flex flex-col items-end gap-1.5">
              <span className="text-sm font-semibold text-gray-700">{cycle.label}</span>
              {reviewStatus && <StatusBadge status={reviewStatus.status} />}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
