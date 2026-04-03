import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router'
import { useAuth } from '../../contexts/AuthContext'
import { useReviewCycle } from '../../contexts/ReviewCycleContext'
import {
  getUser, getPerspectives, getAllObjectives, getAllTasks, getComments,
  setEmployeeRating, setManagerRating, setFinalRating,
} from '../../services/api'
import { computeOverallScore } from '../../services/scoring'
import EmployeeHeader from './EmployeeHeader'
import KpiSummary from './KpiSummary'
import PerspectiveBlock from './PerspectiveBlock'
import ConversationDrawer from './ConversationDrawer'

export default function EmployeeDashboard() {
  const { employeeId } = useParams()
  const { currentUser } = useAuth()
  const { activeCycle } = useReviewCycle()

  const [employee, setEmployee] = useState(null)
  const [manager, setManager] = useState(null)
  const [perspectives, setPerspectives] = useState([])
  const [objectives, setObjectives] = useState([])
  const [tasks, setTasks] = useState([])
  const [commentCounts, setCommentCounts] = useState({})
  const [selectedTask, setSelectedTask] = useState(null)

  const loadData = useCallback(async () => {
    const [emp, persps, objs, allTasks] = await Promise.all([
      getUser(employeeId),
      getPerspectives(),
      getAllObjectives(employeeId),
      getAllTasks(employeeId),
    ])
    setEmployee(emp)
    setPerspectives(persps)
    setObjectives(objs)
    setTasks(allTasks)

    if (emp?.managerId) {
      const mgr = await getUser(emp.managerId)
      setManager(mgr)
    }

    const counts = {}
    for (const task of allTasks) {
      const comments = await getComments(task.id)
      counts[task.id] = comments.length
    }
    setCommentCounts(counts)
  }, [employeeId])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData().catch(console.error)
  }, [loadData])

  async function handleRate(taskId, type, value) {
    if (type === 'employee') await setEmployeeRating(taskId, value)
    else if (type === 'manager') await setManagerRating(taskId, value)
    else if (type === 'final') await setFinalRating(taskId, value)
    const allTasks = await getAllTasks(employeeId)
    setTasks(allTasks)
  }

  if (!employee || !activeCycle) return null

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

  const userRole = currentUser?.role || 'employee'

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <EmployeeHeader employee={employee} manager={manager} cycle={activeCycle} />
      <KpiSummary
        overallScore={overallScore}
        objectivesCompleted={objectivesCompletedPct}
        tasksCompleted={completedTasks}
        totalTasks={tasks.length}
        pendingReviews={pendingReviews}
      />
      <div className="space-y-4">
        {perspectives.map((persp) => (
          <PerspectiveBlock
            key={persp.id} perspective={persp}
            objectives={objectivesByPerspId[persp.id] || []}
            tasksByObjectiveId={tasksByObjectiveId}
            cycleStatus={activeCycle.status} userRole={userRole}
            onRate={handleRate} onOpenConversation={setSelectedTask}
            commentCounts={commentCounts}
          />
        ))}
      </div>
      <ConversationDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onCommentAdded={loadData}
      />
    </div>
  )
}
