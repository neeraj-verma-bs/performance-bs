export default function CommentThread({ comments, users }) {
  const userMap = {}
  for (const u of users) {
    userMap[u.id] = u
  }

  if (comments.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-400">No comments yet</p>
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const author = userMap[comment.authorId]
        return (
          <div key={comment.id} className="flex gap-3">
            <img
              src={author?.avatarUrl || ''}
              alt={author?.name || 'User'}
              className="h-8 w-8 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium text-gray-900">{author?.name || 'Unknown'}</span>
                <span className="text-xs text-gray-400">
                  {new Date(comment.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-gray-600">{comment.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
