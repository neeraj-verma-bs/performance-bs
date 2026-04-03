import { useAuth } from '../../../contexts/AuthContext'

function timeAgo(timestamp) {
  const now = new Date()
  const then = new Date(timestamp)
  const diff = Math.floor((now - then) / 1000)
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`
  return then.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function getDateLabel(timestamp) {
  const date = new Date(timestamp)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function CommentThread({ comments, users }) {
  const { currentUser } = useAuth()
  const userMap = {}
  for (const u of users) userMap[u.id] = u

  if (comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16" style={{ fontFamily: 'Sora, sans-serif' }}>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">
          <svg className="h-6 w-6 text-emerald-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
        </div>
        <p className="mt-3 text-sm font-medium text-gray-400">No comments yet</p>
        <p className="mt-1 text-xs text-gray-300">Start the conversation</p>
      </div>
    )
  }

  // Pre-compute date separators
  const dateSeparators = {}
  let prevLabel = ''
  for (const c of comments) {
    const label = getDateLabel(c.timestamp)
    dateSeparators[c.id] = label !== prevLabel ? label : null
    prevLabel = label
  }

  return (
    <div className="space-y-3" style={{ fontFamily: 'Sora, sans-serif' }}>
      {comments.map((comment) => {
        const author = userMap[comment.authorId]
        const isMe = currentUser?.id === comment.authorId
        const showDateSeparator = dateSeparators[comment.id]

        return (
          <div key={comment.id}>
            {showDateSeparator && (
              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 border-t border-gray-100" />
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-300">{showDateSeparator}</span>
                <div className="flex-1 border-t border-gray-100" />
              </div>
            )}
            <div className={`flex gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`}>
              <img
                src={author?.avatarUrl || ''}
                alt={author?.name || 'User'}
                className="h-7 w-7 shrink-0 rounded-full ring-1 ring-gray-100"
              />
              <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`rounded-2xl px-3.5 py-2.5 ${
                  isMe
                    ? 'bg-gradient-to-br from-emerald-600 to-green-500 text-white'
                    : 'bg-gray-50 ring-1 ring-gray-100 text-gray-700'
                }`}>
                  {!isMe && (
                    <div className="mb-0.5 text-[10px] font-bold text-emerald-600">{author?.name || 'Unknown'}</div>
                  )}
                  <p className="text-[13px] leading-relaxed">{comment.text}</p>
                </div>
                <span className={`mt-1 text-[10px] text-gray-300 ${isMe ? 'text-right' : ''}`}>
                  {timeAgo(comment.timestamp)}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
