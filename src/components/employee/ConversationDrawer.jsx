import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react'
import { useAuth } from '../../contexts/AuthContext'
import { useReviewCycle } from '../../contexts/ReviewCycleContext'
import { getComments, addComment, getUsers } from '../../services/api'
import StatusBadge from '../shared/StatusBadge'
import CommentThread from './CommentThread'
import CommentInput from './CommentInput'

export default function ConversationDrawer({ task, onClose, onCommentAdded }) {
  const { currentUser } = useAuth()
  const { activeCycle } = useReviewCycle()
  const [comments, setComments] = useState([])
  const [users, setUsers] = useState([])
  const scrollRef = useRef(null)

  const isSigned = activeCycle?.status === 'signed_off'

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
      <DialogBackdrop className="fixed inset-0 bg-black/20" />
      <div className="fixed inset-y-0 right-0 flex">
        <DialogPanel className="w-full max-w-md bg-white shadow-xl flex flex-col">
          <div className="border-b border-gray-200 px-5 py-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{task?.title}</h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>
            {task && (
              <div className="mt-2 flex items-center gap-3">
                <StatusBadge status={task.status} />
                <span className="text-xs text-gray-400">{task.weightage}%</span>
                {task.dueDate && <span className="text-xs text-gray-400">Due: {task.dueDate}</span>}
              </div>
            )}
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4">
            <CommentThread comments={comments} users={users} />
          </div>
          <CommentInput onSubmit={handleSubmit} disabled={isSigned} />
        </DialogPanel>
      </div>
    </Dialog>
  )
}
