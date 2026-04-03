import { useState } from 'react'
import { useBasePath } from '../../../hooks/useBasePath'
import { useAuth } from '../../../contexts/AuthContext'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'
import { submitSelfRatings, signOff, reopenReview, isDirectManager } from '../../../services/api'
import StatusBadge from '../shared/StatusBadge'
import ProgressRing from '../shared/ProgressRing'
import ConfirmDialog from '../shared/ConfirmDialog'

export default function ProfilePanel({ employee, manager, reviewStatus, overallScore, stats, employeeId, onStatusChange }) {
  const { currentUser, logout } = useAuth()
  const { activeCycle } = useReviewCycle()
  const basePath = useBasePath()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState(null)
  const [error, setError] = useState('')

  const isOwner = currentUser?.id === employeeId
  const isManager_ = isDirectManager(currentUser?.id, employeeId)
  const isAdmin = currentUser?.role === 'admin'
  const status = reviewStatus?.status

  function openConfirm(action) { setConfirmAction(action); setConfirmOpen(true); setError('') }

  async function handleConfirm() {
    try {
      if (confirmAction === 'submit') await submitSelfRatings(employeeId, activeCycle.id)
      else if (confirmAction === 'signoff') await signOff(employeeId, activeCycle.id)
      else if (confirmAction === 'reopen') await reopenReview(employeeId, activeCycle.id)
      if (onStatusChange) onStatusChange()
      setError('')
    } catch (err) { setError(err.message) }
  }

  async function handleExportPdf() {
    const { default: jsPDF } = await import('jspdf')
    await import('jspdf-autotable')
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text(`Performance Review — ${employee.name}`, 14, 20)
    doc.setFontSize(10)
    doc.text(`${activeCycle?.label || ''} | Status: ${status}`, 14, 28)
    doc.save(`review-${employee.name.replace(/\s+/g, '-').toLowerCase()}.pdf`)
  }

  const CONFIRMS = {
    submit: { title: 'Submit Self-Ratings', message: 'Your ratings will be locked.', label: 'Submit' },
    signoff: { title: 'Sign Off Review', message: 'All ratings will be locked and visible.', label: 'Sign Off' },
    reopen: { title: 'Reopen Review', message: 'Reverts to In Review status.', label: 'Reopen' },
  }
  const cm = confirmAction ? CONFIRMS[confirmAction] : {}

  return (
    <aside className="sticky top-20 flex w-72 shrink-0 flex-col self-start overflow-y-auto rounded-2xl" style={{ background: 'linear-gradient(180deg, #065f46 0%, #047857 100%)', fontFamily: 'Sora, sans-serif', minHeight: 'calc(100vh - 6rem)' }}>
      <div className="flex-1 p-6">
        {/* Avatar + Name */}
        <div className="mb-6 text-center">
          <img src={employee.avatarUrl} alt={employee.name}
            className="mx-auto h-16 w-16 rounded-2xl ring-3 ring-white/20" />
          <h2 className="mt-3 text-lg font-bold text-white">{employee.name}</h2>
          <p className="text-xs text-emerald-200">{employee.title}</p>
          {manager && <p className="mt-1 text-[10px] text-emerald-300/60">Reports to {manager.name}</p>}
        </div>

        {/* Score Gauge */}
        <div className="mb-5 rounded-2xl bg-white/10 p-4 text-center">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-emerald-300/60">Overall Score</p>
          <div className="mx-auto w-fit">
            <ProgressRing value={overallScore ?? 0} max={5} color="#34d399" />
          </div>
          <p className="mt-1 text-2xl font-bold text-white">{overallScore != null ? overallScore.toFixed(1) : '—'}</p>
          <p className="text-[10px] text-emerald-300/50">out of 5</p>
        </div>

        {/* Quick Stats */}
        <div className="mb-5 grid grid-cols-2 gap-2">
          {[
            { label: 'Tasks Done', value: stats.tasksCompleted },
            { label: 'Pending', value: stats.pendingReviews },
            { label: 'Objectives', value: stats.totalObjectives },
            { label: 'Complete', value: `${stats.objectivesCompletedPct}%` },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-white/10 px-3 py-2.5 text-center">
              <div className="text-lg font-bold text-white">{s.value}</div>
              <div className="text-[9px] font-medium text-emerald-300/50 uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Review Status */}
        <div className="mb-4 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5">
          <span className="text-xs text-emerald-100">{activeCycle?.label}</span>
          {reviewStatus && <StatusBadge status={status} />}
        </div>

        {error && <p className="mb-2 text-xs text-red-300">{error}</p>}

        {/* CTA */}
        {isOwner && status === 'draft' && (
          <button onClick={() => openConfirm('submit')}
            className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-400">
            Submit Self-Ratings
          </button>
        )}
        {isManager_ && status === 'in_review' && (
          <button onClick={() => openConfirm('signoff')}
            className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-400">
            Sign Off Review
          </button>
        )}
        {isAdmin && status === 'signed_off' && (
          <button onClick={() => openConfirm('reopen')}
            className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-400">
            Reopen
          </button>
        )}
        {status === 'signed_off' && (
          <button onClick={handleExportPdf}
            className="mt-2 w-full rounded-xl bg-white/10 py-2.5 text-xs font-medium text-emerald-200 transition hover:bg-white/20">
            Export PDF
          </button>
        )}
      </div>

      <ConfirmDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleConfirm}
        title={cm.title || ''} message={cm.message || ''} confirmLabel={cm.label || 'Confirm'} />
    </aside>
  )
}
