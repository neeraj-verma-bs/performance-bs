import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react'
import { useAuth } from '../../../contexts/AuthContext'
import { getComments, addComment, getUsers } from '../../../services/api'
import StatusBadge from '../shared/StatusBadge'
import CommentThread from './CommentThread'
import CommentInput from './CommentInput'

export default function ConversationDrawer({ task, onClose, onCommentAdded, reviewStatus, employeeName }) {
  const { currentUser } = useAuth()
  const [comments, setComments] = useState([])
  const [users, setUsers] = useState([])
  const scrollRef = useRef(null)

  const isSigned = reviewStatus === 'signed_off'

  useEffect(() => {
    if (task) {
      Promise.all([getComments(task.id), getUsers()]).then(([c, u]) => {
        setComments(c)
        setUsers(u)
      })
    }
  }, [task])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [comments])

  async function handleSubmit(text) {
    await addComment(task.id, currentUser.id, text)
    const updated = await getComments(task.id)
    setComments(updated)
    if (onCommentAdded) onCommentAdded()
  }

  return (
    <Dialog open={!!task} onClose={onClose} className="relative z-40">
      <DialogBackdrop className="fixed inset-0 bg-black/20 backdrop-blur-[2px]" />
      <div className="fixed inset-y-0 right-0 flex">
        <DialogPanel className="w-full max-w-md bg-white shadow-2xl flex flex-col" style={{ fontFamily: 'Sora, sans-serif' }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                {employeeName && (
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                    {employeeName}&apos;s Task
                  </div>
                )}
                <h3 className="truncate text-sm font-semibold text-white">{task?.title}</h3>
              </div>
              <button onClick={onClose} className="ml-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-emerald-300 transition hover:bg-white/10 hover:text-white">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            {task && (
              <div className="mt-2 flex items-center gap-2">
                <StatusBadge status={task.status} />
                <span className="text-[11px] text-emerald-200/70">{task.weightage}% weight</span>
                {task.dueDate && (
                  <span className="flex items-center gap-1 text-[11px] text-emerald-200/70">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    {task.dueDate}
                  </span>
                )}
              </div>
            )}
          </div>
          {/* Messages */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              {comments.length} message{comments.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
            <CommentThread comments={comments} users={users} />
          </div>
          <CommentInput onSubmit={handleSubmit} disabled={isSigned} />
        </DialogPanel>
      </div>
    </Dialog>
  )
}
