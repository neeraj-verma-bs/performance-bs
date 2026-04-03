import StatusBadge from '../shared/StatusBadge'

export default function EmployeeHeader({ employee, manager, cycle, reviewStatus, departmentName }) {
  return (
    <div className="rounded-3xl bg-white/60 p-6 shadow-sm backdrop-blur-xl ring-1 ring-white/80" style={{ fontFamily: 'Outfit, sans-serif' }}>
      <div className="flex items-center gap-5">
        <img src={employee.avatarUrl} alt="" className="h-16 w-16 rounded-2xl shadow-md" />
        <div className="flex-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500">{departmentName || '—'}</p>
          <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
          <div className="mt-1 flex items-center gap-3 text-sm text-gray-400">
            <span>{employee.title}</span>
            {manager && <span>Reports to {manager.name}</span>}
          </div>
        </div>
        <div className="text-right">
          {cycle && <div className="text-sm font-semibold text-gray-600">{cycle.label}</div>}
          {reviewStatus && <StatusBadge status={reviewStatus.status} />}
        </div>
      </div>
    </div>
  )
}
