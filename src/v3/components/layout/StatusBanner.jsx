import { useState } from 'react'
import { submitSelfRatings, signOff, reopenReview, isDirectManager } from '../../../services/api'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'
import ConfirmDialog from '../shared/ConfirmDialog'
import StatusBadge from '../shared/StatusBadge'

export default function StatusBanner({ currentUser, employeeId, reviewStatus, onStatusChange }) {
  const { activeCycle } = useReviewCycle()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState(null)
  const [error, setError] = useState('')

  if (!reviewStatus || !currentUser || !activeCycle) return null

  const { status } = reviewStatus
  const isOwner = currentUser.id === employeeId
  const isManager = isDirectManager(currentUser.id, employeeId)
  const isAdmin = currentUser.role === 'admin'

  function openConfirm(action) {
    setConfirmAction(action)
    setConfirmOpen(true)
    setError('')
  }

  async function handleConfirm() {
    try {
      if (confirmAction === 'submit') {
        await submitSelfRatings(employeeId, activeCycle.id)
      } else if (confirmAction === 'signoff') {
        await signOff(employeeId, activeCycle.id)
      } else if (confirmAction === 'reopen') {
        await reopenReview(employeeId, activeCycle.id)
      }
      if (onStatusChange) onStatusChange()
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  let bannerText = ''
  let actionButton = null
  let bannerStyle = 'bg-gray-50 ring-gray-200'

  if (isOwner) {
    if (status === 'draft') {
      bannerText = 'Complete your self-ratings and submit for review'
      bannerStyle = 'bg-indigo-50/50 ring-indigo-200'
      actionButton = (
        <button onClick={() => openConfirm('submit')}
          className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:shadow-md hover:shadow-indigo-200">
          Submit Self-Ratings
        </button>
      )
    } else if (status === 'in_review') {
      bannerText = 'Waiting for manager review'
      bannerStyle = 'bg-violet-50/50 ring-violet-200'
    } else {
      bannerText = 'Review complete'
      bannerStyle = 'bg-emerald-50/50 ring-emerald-200'
    }
  } else if (isManager) {
    if (status === 'draft') {
      bannerText = 'Waiting for employee to submit self-ratings'
    } else if (status === 'in_review') {
      bannerText = 'Review employee ratings and sign off'
      bannerStyle = 'bg-teal-50/50 ring-teal-200'
      actionButton = (
        <button onClick={() => openConfirm('signoff')}
          className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:shadow-md hover:shadow-emerald-200">
          Sign Off
        </button>
      )
    } else {
      bannerText = 'Review signed off'
      bannerStyle = 'bg-emerald-50/50 ring-emerald-200'
    }
  } else if (isAdmin) {
    if (status === 'signed_off') {
      bannerText = 'Review has been signed off'
      bannerStyle = 'bg-emerald-50/50 ring-emerald-200'
      actionButton = (
        <button onClick={() => openConfirm('reopen')}
          className="rounded-xl bg-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600">
          Reopen
        </button>
      )
    } else {
      bannerText = `Review is in ${status.replace('_', ' ')} status`
    }
  } else {
    bannerText = status === 'signed_off' ? 'Review complete' : `Review is in ${status.replace('_', ' ')} status`
  }

  const CONFIRM_MESSAGES = {
    submit: { title: 'Submit Self-Ratings', message: 'Are you sure? Your ratings will be locked.', label: 'Submit' },
    signoff: { title: 'Sign Off Review', message: 'Are you sure? All ratings will be locked and visible.', label: 'Sign Off' },
    reopen: { title: 'Reopen Review', message: 'This will revert the review to In Review status.', label: 'Reopen' },
  }

  const confirmMsg = confirmAction ? CONFIRM_MESSAGES[confirmAction] : {}

  return (
    <>
      <div className={`flex flex-1 items-center justify-between rounded-2xl px-5 py-3.5 ring-1 ${bannerStyle}`}>
        <div className="flex items-center gap-3">
          <StatusBadge status={status} />
          <span className="text-sm text-gray-600">{bannerText}</span>
        </div>
        <div className="flex items-center gap-3">
          {error && <span className="text-xs font-medium text-red-500">{error}</span>}
          {actionButton}
        </div>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        title={confirmMsg.title || ''}
        message={confirmMsg.message || ''}
        confirmLabel={confirmMsg.label || 'Confirm'}
      />
    </>
  )
}
