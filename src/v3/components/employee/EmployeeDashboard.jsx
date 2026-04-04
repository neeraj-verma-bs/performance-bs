/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback } from 'react'
import { useParams, Link, Navigate } from 'react-router'
import { useAuth } from '../../../contexts/AuthContext'
import { useBasePath } from '../../../hooks/useBasePath'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'
import {
  getUser, getPerspectives, getAllObjectives, getAllTasks, getComments,
  setEmployeeRating, setManagerRating, setFinalRating,
  getUserReviewStatus, isDirectManager, getDepartments, canViewEmployeeReview,
} from '../../../services/api'
import { computeOverallScore, computeObjectiveScore } from '../../../services/scoring'
import EmployeeHeader from './EmployeeHeader'
import KpiSummary from './KpiSummary'
import PerspectiveBlock from './PerspectiveBlock'
import ConversationDrawer from './ConversationDrawer'
import StatusBanner from '../layout/StatusBanner'

export default function EmployeeDashboard() {
  const { employeeId } = useParams()
  const { currentUser } = useAuth()
  const basePath = useBasePath()
  const { activeCycle } = useReviewCycle()

  const [employee, setEmployee] = useState(null)
  const [manager, setManager] = useState(null)
  const [perspectives, setPerspectives] = useState([])
  const [objectives, setObjectives] = useState([])
  const [tasks, setTasks] = useState([])
  const [commentCounts, setCommentCounts] = useState({})
  const [selectedTask, setSelectedTask] = useState(null)
  const [reviewStatus, setReviewStatus] = useState(null)
  const [departmentName, setDepartmentName] = useState('')

  const loadData = useCallback(async () => {
    if (!activeCycle || !currentUser) return
    if (!canViewEmployeeReview(currentUser.id, currentUser.role, employeeId)) return
    const emp = await getUser(employeeId)
    if (!emp) return
    setEmployee(emp)

    const [persps, objs, allTasks, revStatus] = await Promise.all([
      getPerspectives(),
      getAllObjectives(emp.departmentId),
      getAllTasks(employeeId),
      getUserReviewStatus(employeeId, activeCycle.id),
    ])
    setPerspectives(persps)
    setObjectives(objs)
    setTasks(allTasks)
    setReviewStatus(revStatus)

    if (emp.managerId) {
      const mgr = await getUser(emp.managerId)
      setManager(mgr)
    }

    const depts = await getDepartments()
    const dept = depts.find((d) => d.id === emp.departmentId)
    setDepartmentName(dept?.name || '')

    const counts = {}
    for (const task of allTasks) {
      const comments = await getComments(task.id)
      counts[task.id] = comments.length
    }
    setCommentCounts(counts)
  }, [employeeId, activeCycle?.id, currentUser])

  useEffect(() => {
    loadData().catch(console.error)
  }, [loadData])

  async function handleRate(taskId, type, value) {
    if (type === 'employee') await setEmployeeRating(taskId, value)
    else if (type === 'manager') await setManagerRating(taskId, value)
    else if (type === 'final') await setFinalRating(taskId, value)
    const allTasks = await getAllTasks(employeeId)
    setTasks(allTasks)
  }

  async function handleExportPdf() {
    const { default: jsPDF } = await import('jspdf')
    const { default: autoTable } = await import('jspdf-autotable')
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text(`Performance Review — ${employee.name}`, 14, 20)
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text(`${employee.title} | ${departmentName} | ${activeCycle.label}`, 14, 28)
    doc.text(`Manager: ${manager?.name || '—'} | Status: ${reviewStatus?.status}`, 14, 34)

    let y = 44
    for (const persp of perspectives) {
      const perspObjs = objectives.filter((o) => o.perspectiveId === persp.id)
      if (perspObjs.length === 0) continue

      doc.setFontSize(12)
      doc.setTextColor(0)
      doc.text(`${persp.title} (${persp.weightage}%)`, 14, y)
      y += 6

      const rows = []
      for (const obj of perspObjs) {
        const objTasks = tasks.filter((t) => t.objectiveId === obj.id)
        const score = computeObjectiveScore(objTasks)
        for (const task of objTasks) {
          rows.push([
            obj.title,
            task.title,
            `${task.weightage}%`,
            task.employeeRating ?? '—',
            task.managerRating ?? '—',
            task.finalRating ?? '—',
            score != null ? score.toFixed(2) : '—',
          ])
        }
      }

      autoTable(doc, {
        startY: y,
        head: [['Objective', 'Task', 'Weight', 'Self', 'Manager', 'Final', 'Obj Score']],
        body: rows,
        styles: { fontSize: 8 },
        headStyles: { fillColor: [99, 102, 241] },
        margin: { left: 14, right: 14 },
      })
      y = doc.lastAutoTable.finalY + 10
    }

    doc.save(`review-${employee.name.replace(/\s+/g, '-').toLowerCase()}-${activeCycle.label}.pdf`)
  }

  if (!currentUser) return null
  if (!canViewEmployeeReview(currentUser.id, currentUser.role, employeeId)) {
    return <Navigate to={`${basePath}/employee/${currentUser.id}/review`} replace />
  }
  if (!employee || !activeCycle || !reviewStatus) return null

  const objectivesByPerspId = {}
  for (const obj of objectives) {
    if (!objectivesByPerspId[obj.perspectiveId]) objectivesByPerspId[obj.perspectiveId] = []
    objectivesByPerspId[obj.perspectiveId].push(obj)
  }

  const tasksByObjectiveId = {}
  for (const task of tasks) {
    if (!tasksByObjectiveId[task.objectiveId]) tasksByObjectiveId[task.objectiveId] = []
    tasksByObjectiveId[task.objectiveId].push(task)
  }

  const overallScore = computeOverallScore(perspectives, objectivesByPerspId, tasksByObjectiveId)
  const completedTasks = tasks.filter((t) => t.status === 'completed').length
  const totalObjectives = objectives.length
  const completedObjectives = objectives.filter((obj) => {
    const objTasks = tasksByObjectiveId[obj.id] || []
    return objTasks.length > 0 && objTasks.every((t) => t.status === 'completed')
  }).length
  const objectivesCompletedPct = totalObjectives > 0 ? Math.round((completedObjectives / totalObjectives) * 100) : 0
  const pendingReviews = tasks.filter((t) => t.employeeRating == null).length

  const isOwner = currentUser?.id === employeeId
  const isManagerOfEmployee = isDirectManager(currentUser?.id, employeeId)
  const hasObjectives = objectives.length > 0

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {!isOwner && (
        <Link to={`${basePath}/team`} className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 ring-1 ring-gray-200 transition hover:bg-indigo-50 hover:text-indigo-700">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
          Back to View Members
        </Link>
      )}
      <EmployeeHeader employee={employee} manager={manager} cycle={activeCycle} reviewStatus={reviewStatus} departmentName={departmentName} />

      {/* Action bar */}
      <div className="flex items-center gap-2">
        <StatusBanner
          currentUser={currentUser}
          employeeId={employeeId}
          reviewStatus={reviewStatus}
          onStatusChange={loadData}
        />
        {reviewStatus?.status === 'signed_off' && (
          <button
            onClick={handleExportPdf}
            className="flex shrink-0 items-center gap-2 rounded-2xl bg-white px-4 py-3.5 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 transition hover:bg-gray-50 hover:text-indigo-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
            Export PDF
          </button>
        )}
      </div>

      <KpiSummary
        overallScore={overallScore}
        objectivesCompleted={objectivesCompletedPct}
        tasksCompleted={completedTasks}
        totalTasks={tasks.length}
        pendingReviews={pendingReviews}
      />

      {/* Empty department objectives message (#9) */}
      {!hasObjectives && (
        <div className="rounded-2xl bg-white px-6 py-14 text-center ring-1 ring-gray-100">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 ring-1 ring-amber-200">
            <svg className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
          </div>
          <h3 className="mt-4 text-sm font-semibold text-gray-700">No objectives configured</h3>
          <p className="mt-1.5 text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
            The <span className="font-medium text-gray-600">{departmentName}</span> department doesn&apos;t have any objectives set up yet. Please contact your admin to configure objectives for your department.
          </p>
        </div>
      )}

      {hasObjectives && (
        <div className="space-y-4">
          {perspectives.map((persp) => (
            <PerspectiveBlock
              key={persp.id} perspective={persp}
              objectives={objectivesByPerspId[persp.id] || []}
              tasksByObjectiveId={tasksByObjectiveId}
              reviewStatus={reviewStatus?.status}
              isOwner={isOwner} isManager={isManagerOfEmployee}
              onRate={handleRate} onOpenConversation={setSelectedTask}
              commentCounts={commentCounts}
            />
          ))}
        </div>
      )}

      <ConversationDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onCommentAdded={loadData}
        reviewStatus={reviewStatus?.status}
        employeeName={employee.name}
      />
    </div>
  )
}
