import { useState, useEffect } from 'react'
import { getComments, getUsers, getAllTasks } from '../../../services/api'

export default function CommentsFeed({ employeeId, onOpenTask }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      const [users, tasks] = await Promise.all([getUsers(), getAllTasks(employeeId)])
      const userMap = {}; for (const u of users) userMap[u.id] = u
      const taskMap = {}; for (const t of tasks) taskMap[t.id] = t

      const allComments = []
      for (const t of tasks) {
        const comments = await getComments(t.id)
        for (const c of comments) allComments.push({ ...c, task: t })
      }
      allComments.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

      setItems(allComments.slice(0, 4).map((c) => ({
        id: c.id, author: userMap[c.authorId], task: c.task, text: c.text, timestamp: c.timestamp,
      })))
    }
    load()
  }, [employeeId])

  function timeAgo(ts) {
    const diff = Math.floor((new Date().getTime() - new Date(ts).getTime()) / 1000) // eslint-disable-line react-hooks/purity
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5" style={{ fontFamily: 'Sora, sans-serif' }}>
      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Recent Comments</p>
      {items.length === 0 && <p className="py-4 text-center text-xs text-gray-300">No comments yet</p>}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} onClick={() => onOpenTask?.(item.task)}
            className="flex gap-3 cursor-pointer rounded-xl p-2 -mx-2 transition hover:bg-emerald-50/50">
            <img src={item.author?.avatarUrl || ''} alt="" className="h-7 w-7 rounded-lg shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-gray-800">{item.author?.name}</span>
                <span className="text-gray-300">on</span>
                <span className="font-medium text-emerald-700 truncate">{item.task?.title}</span>
                <span className="ml-auto shrink-0 text-gray-300">{timeAgo(item.timestamp)}</span>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 truncate">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
