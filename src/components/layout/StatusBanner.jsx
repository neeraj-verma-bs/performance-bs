import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useReviewCycle } from '../../contexts/ReviewCycleContext'
import { submitSelfRatings, signOff, reopenReview } from '../../services/api'
import ConfirmDialog from '../shared/ConfirmDialog'

export default function StatusBanner() {
  const { currentUser } = useAuth()
  const { activeCycle, refresh } = useReviewCycle()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState(null)
  const [error, setError] = useState('')

  if (!activeCycle || !currentUser) return null

  const { status } = activeCycle
  const role = currentUser.role

  function openConfirm(action) {
    setConfirmAction(action)
    setConfirmOpen(true)
    setError('')
  }

  async function handleConfirm() {
    try {
      if (confirmAction === 'submit') {
        await submitSelfRatings(activeCycle.id, currentUser.id)
      } else if (confirmAction === 'signoff') {
        await signOff(activeCycle.id, currentUser.id)
      } else if (confirmAction === 'reopen') {
        await reopenReview(activeCycle.id)
      }
      await refresh()
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  let bannerText = ''
  let actionButton = null

  if (role === 'employee') {
    if (status === 'draft') {
      bannerText = 'Complete your self-ratings and submit for review'
      actionButton = (
        <button
          onClick={() => openConfirm('submit')}
          className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Submit Self-Ratings
        </button>
      )
    } else if (status === 'in_review') {
      bannerText = 'Waiting for manager review'
    } else {
      bannerText = 'Review complete'
    }
  } else if (role === 'manager') {
    if (status === 'draft') {
      bannerText = 'Waiting for employee to submit self-ratings'
    } else if (status === 'in_review') {
      bannerText = 'Review employee ratings and sign off'
      actionButton = (
        <button
          onClick={() => openConfirm('signoff')}
          className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Sign Off
        </button>
      )
    } else {
      bannerText = 'Review complete'
    }
  } else if (role === 'admin') {
    if (status === 'signed_off') {
      bannerText = 'Review has been signed off'
      actionButton = (
        <button
          onClick={() => openConfirm('reopen')}
          className="rounded-lg bg-amber-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-amber-700"
        >
          Reopen
        </button>
      )
    } else {
      bannerText = `Review cycle is in ${status.replace('_', ' ')} status`
    }
  }

  const CONFIRM_MESSAGES = {
    submit: { title: 'Submit Self-Ratings', message: 'Are you sure you want to submit? Your ratings will be locked.', label: 'Submit' },
    signoff: { title: 'Sign Off Review', message: 'Are you sure you want to sign off? All ratings will be locked and visible.', label: 'Sign Off' },
    reopen: { title: 'Reopen Review', message: 'This will revert the review to In Review status.', label: 'Reopen' },
  }

  const confirmMsg = confirmAction ? CONFIRM_MESSAGES[confirmAction] : {}

  return (
    <>
      <div className="flex items-center justify-between bg-gray-50 border-b border-gray-200 px-6 py-3">
        <span className="text-sm text-gray-600">{bannerText}</span>
        <div className="flex items-center gap-3">
          {error && <span className="text-sm text-red-500">{error}</span>}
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
