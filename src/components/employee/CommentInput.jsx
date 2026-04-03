import { useState } from 'react'

export default function CommentInput({ onSubmit, disabled }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  if (disabled) {
    return (
      <div className="border-t border-gray-200 px-4 py-3">
        <p className="text-sm text-gray-400">Comments are locked after sign-off</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-200 px-4 py-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </form>
  )
}
