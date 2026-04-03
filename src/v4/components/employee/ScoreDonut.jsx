import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const COLORS = ['#059669', '#10b981', '#6ee7b7', '#a7f3d0']

export default function ScoreDonut({ perspectives }) {
  const data = perspectives.map((p) => ({ name: p.title, value: p.weightage }))

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5" style={{ fontFamily: 'Sora, sans-serif' }}>
      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Score by Perspective</p>
      <div className="flex items-center gap-6">
        <div className="h-28 w-28 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={32} outerRadius={52} dataKey="value" strokeWidth={0}>
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2">
          {perspectives.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="text-xs text-gray-600">{p.title}</span>
              <span className="ml-auto text-xs font-semibold text-gray-800">{p.weightage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
