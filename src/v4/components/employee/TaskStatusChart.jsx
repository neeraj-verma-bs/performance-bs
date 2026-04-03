import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'

const COLORS = { 'Not Started': '#d1d5db', 'In Progress': '#f59e0b', 'Completed': '#059669' }

export default function TaskStatusChart({ tasks }) {
  const counts = { 'Not Started': 0, 'In Progress': 0, 'Completed': 0 }
  for (const t of tasks) {
    if (t.status === 'not_started') counts['Not Started']++
    else if (t.status === 'in_progress') counts['In Progress']++
    else if (t.status === 'completed') counts['Completed']++
  }
  const data = Object.entries(counts).map(([name, count]) => ({ name, count }))

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5" style={{ fontFamily: 'Sora, sans-serif' }}>
      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Task Status</p>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={32}>
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis hide allowDecimals={false} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fontSize: 12, fontWeight: 700, fill: '#374151' }}>
              {data.map((entry) => <Cell key={entry.name} fill={COLORS[entry.name]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
