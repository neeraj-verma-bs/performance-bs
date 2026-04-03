import StatusBadge from '../shared/StatusBadge'

export default function EmployeeHeader({ employee, manager, cycle }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-4">
        <img src={employee.avatarUrl} alt={employee.name} className="h-16 w-16 rounded-full" />
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900">{employee.name}</h2>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
            <span>ID: {employee.id}</span>
            <span>{employee.department}</span>
            <span>Manager: {manager?.name || '—'}</span>
          </div>
        </div>
        <div className="text-right">
          {cycle && (
            <>
              <div className="text-sm font-medium text-gray-700">{cycle.label}</div>
              <StatusBadge status={cycle.status} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
