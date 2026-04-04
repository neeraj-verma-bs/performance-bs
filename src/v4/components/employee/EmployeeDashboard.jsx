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
import { computeOverallScore } from '../../../services/scoring'
import ProfilePanel from '../layout/ProfilePanel'
import DashboardTab from './DashboardTab'
import ObjectivesTab from './ObjectivesTab'
import ConversationDrawer from './ConversationDrawer'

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
  const [activeTab, setActiveTab] = useState('dashboard')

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

    if (emp.managerId) { const mgr = await getUser(emp.managerId); setManager(mgr) }

    const depts = await getDepartments()
    setDepartmentName(depts.find((d) => d.id === emp.departmentId)?.name || '')

    const counts = {}
    for (const task of allTasks) { const c = await getComments(task.id); counts[task.id] = c.length }
    setCommentCounts(counts)
  }, [employeeId, activeCycle?.id, currentUser])

  useEffect(() => { loadData().catch(console.error) }, [loadData])

  async function handleRate(taskId, type, value) {
    if (type === 'employee') await setEmployeeRating(taskId, value)
    else if (type === 'manager') await setManagerRating(taskId, value)
    else if (type === 'final') await setFinalRating(taskId, value)
    setTasks(await getAllTasks(employeeId))
  }

  if (!currentUser) return null
  if (!canViewEmployeeReview(currentUser.id, currentUser.role, employeeId)) {
    return <Navigate to={`${basePath}/employee/${currentUser.id}/review`} replace />
  }
  if (!employee || !activeCycle || !reviewStatus) return null

  const objectivesByPerspId = {}
  for (const obj of objectives) { if (!objectivesByPerspId[obj.perspectiveId]) objectivesByPerspId[obj.perspectiveId] = []; objectivesByPerspId[obj.perspectiveId].push(obj) }

  const tasksByObjectiveId = {}
  for (const task of tasks) { if (!tasksByObjectiveId[task.objectiveId]) tasksByObjectiveId[task.objectiveId] = []; tasksByObjectiveId[task.objectiveId].push(task) }

  const overallScore = computeOverallScore(perspectives, objectivesByPerspId, tasksByObjectiveId)
  const completedTasks = tasks.filter((t) => t.status === 'completed').length
  const completedObjectives = objectives.filter((obj) => { const ot = tasksByObjectiveId[obj.id] || []; return ot.length > 0 && ot.every((t) => t.status === 'completed') }).length
  const objectivesCompletedPct = objectives.length > 0 ? Math.round((completedObjectives / objectives.length) * 100) : 0
  const pendingReviews = tasks.filter((t) => t.employeeRating == null).length

  const isOwner = currentUser?.id === employeeId
  const isManagerOfEmployee = isDirectManager(currentUser?.id, employeeId)

  return (
    <div className="flex gap-6" style={{ fontFamily: 'Sora, sans-serif' }}>
      <ProfilePanel employee={employee} manager={manager} reviewStatus={reviewStatus}
        overallScore={overallScore} employeeId={employeeId} onStatusChange={loadData}
        stats={{ tasksCompleted: completedTasks, pendingReviews, totalObjectives: objectives.length, objectivesCompletedPct }} />

      <div className="flex-1 min-w-0">
        {!isOwner && (
          <Link to={`${basePath}/team`} className="mb-4 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 ring-1 ring-gray-200 transition hover:bg-emerald-50 hover:text-emerald-700">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
            Back to View Members
          </Link>
        )}
        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-xl bg-gray-100 p-1 w-fit">
          {['dashboard', 'objectives'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-5 py-2 text-sm font-semibold capitalize transition ${activeTab === tab ? 'bg-emerald-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <DashboardTab employee={employee} perspectives={perspectives} objectivesByPerspId={objectivesByPerspId}
            tasksByObjectiveId={tasksByObjectiveId} tasks={tasks} employeeId={employeeId}
            onOpenTask={(t) => { setSelectedTask(t); setActiveTab('objectives') }} cycle={activeCycle} />
        )}

        {activeTab === 'objectives' && (
          <ObjectivesTab perspectives={perspectives} objectives={objectives} tasksByObjectiveId={tasksByObjectiveId}
            reviewStatus={reviewStatus?.status} isOwner={isOwner} isManager={isManagerOfEmployee}
            onRate={handleRate} onOpenConversation={setSelectedTask} commentCounts={commentCounts}
            departmentName={departmentName} />
        )}

        <ConversationDrawer task={selectedTask} onClose={() => setSelectedTask(null)}
          onCommentAdded={loadData} reviewStatus={reviewStatus?.status} employeeName={employee.name} />
      </div>
    </div>
  )
}
