import StatusBadge from '../shared/StatusBadge'

export default function EmployeeHeader({ employee, manager, cycle, reviewStatus, departmentName }) {
  return (
    <div className="flex items-end justify-between border-b border-stone-200 pb-6">
      <div className="flex items-center gap-5">
        <img src={employee.avatarUrl} alt={employee.name} className="h-20 w-20 rounded-2xl object-cover" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-teal-700">{departmentName || '—'}</p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-stone-900" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {employee.name}
          </h1>
          <div className="mt-1 flex items-center gap-3 text-sm text-stone-500">
            <span>{employee.title}</span>
            {manager && <span>Reports to {manager.name}</span>}
          </div>
        </div>
      </div>
      <div className="text-right">
        {cycle && <div className="text-sm font-semibold text-stone-600">{cycle.label}</div>}
        {reviewStatus && <StatusBadge status={reviewStatus.status} />}
      </div>
    </div>
  )
}
