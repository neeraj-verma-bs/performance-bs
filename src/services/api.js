import store, { generateId, persist } from './store'

const DELAY = 150

function delay(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), DELAY))
}

// --- Users ---

export function getUsers() {
  return delay([...store.users])
}

export function getUser(id) {
  const user = store.users.find((u) => u.id === id)
  return delay(user || null)
}

// --- Departments ---

export function getDepartments() {
  return delay(store.departments.map((d) => ({ ...d })))
}

export function createDepartment(name) {
  const dept = { id: generateId('dept'), name }
  store.departments.push(dept)
  persist()
  return delay({ ...dept })
}

export function updateDepartment(id, name) {
  const dept = store.departments.find((d) => d.id === id)
  if (!dept) throw new Error('Department not found')
  dept.name = name
  persist()
  return delay({ ...dept })
}

export function deleteDepartment(id) {
  const idx = store.departments.findIndex((d) => d.id === id)
  if (idx === -1) throw new Error('Department not found')
  // Cascade: delete objectives, tasks, comments for this department
  const objIds = store.objectives.filter((o) => o.departmentId === id).map((o) => o.id)
  const taskIds = store.tasks.filter((t) => objIds.includes(t.objectiveId)).map((t) => t.id)
  store.comments = store.comments.filter((c) => !taskIds.includes(c.taskId))
  store.tasks = store.tasks.filter((t) => !objIds.includes(t.objectiveId))
  store.objectives = store.objectives.filter((o) => o.departmentId !== id)
  store.departments.splice(idx, 1)
  persist()
  return delay(undefined)
}

// --- Projects ---

export function getProjects() {
  return delay(store.projects.map((p) => ({ ...p })))
}

export function getProject(id) {
  const p = store.projects.find((p) => p.id === id)
  return delay(p ? { ...p } : null)
}

// --- Project Assignments ---

export function getProjectAssignments(projectId) {
  return delay(store.projectAssignments.filter((a) => a.projectId === projectId).map((a) => ({ ...a })))
}

export function getUserProjects(userId) {
  const assignments = store.projectAssignments.filter((a) => a.userId === userId)
  return delay(assignments.map((a) => {
    const project = store.projects.find((p) => p.id === a.projectId)
    return { ...project, role: a.role, reportsTo: a.reportsTo }
  }))
}

export function getProjectTeam(projectId) {
  const assignments = store.projectAssignments.filter((a) => a.projectId === projectId)
  return delay(assignments.map((a) => {
    const user = store.users.find((u) => u.id === a.userId)
    return { ...user, role: a.role, reportsTo: a.reportsTo, mt: a.mt, alerts: a.alerts }
  }))
}

/** Check if currentUser is a PM for targetUser in any project */
export function isProjectManager(currentUserId, targetUserId) {
  return store.projectAssignments.some(
    (a) => a.userId === targetUserId && a.reportsTo === currentUserId
  )
}

// --- Hierarchy helpers ---

export function getDirectReports(userId) {
  return delay(store.users.filter((u) => u.managerId === userId).map((u) => ({ ...u })))
}

export function getAllReports(userId) {
  const result = []
  function collect(managerId) {
    const reports = store.users.filter((u) => u.managerId === managerId)
    for (const r of reports) {
      result.push({ ...r })
      collect(r.id)
    }
  }
  collect(userId)
  return delay(result)
}

/** Synchronous — for nav visibility (any RM or PM subordinates). */
function getAllReportsSync(userId) {
  const result = []
  function collect(managerId) {
    const reports = store.users.filter((u) => u.managerId === managerId)
    for (const r of reports) {
      result.push(r)
      collect(r.id)
    }
  }
  collect(userId)
  return result
}

/** True if user has reporting-manager descendants or project downlines (someone has reportsTo = user). */
export function hasReportingSubordinates(userId) {
  if (getAllReportsSync(userId).length > 0) return true
  return store.projectAssignments.some((a) => a.reportsTo === userId)
}

export function isDirectManager(currentUserId, targetUserId) {
  const target = store.users.find((u) => u.id === targetUserId)
  return target?.managerId === currentUserId
}

export function isInManagementChain(currentUserId, targetUserId) {
  let user = store.users.find((u) => u.id === targetUserId)
  while (user && user.managerId) {
    if (user.managerId === currentUserId) return true
    user = store.users.find((u) => u.id === user.managerId)
  }
  return false
}

/** Synchronous — who may open another employee’s review (deep link). Self, admin, RM chain above target, or PM of target in a project. */
export function canViewEmployeeReview(viewerId, viewerRole, targetEmployeeId) {
  if (!viewerId || !targetEmployeeId) return false
  if (viewerId === targetEmployeeId) return true
  if (viewerRole === 'admin') return true
  if (isInManagementChain(viewerId, targetEmployeeId)) return true
  if (isProjectManager(viewerId, targetEmployeeId)) return true
  return false
}

// --- Review Cycles ---

export function getReviewCycles() {
  return delay([...store.reviewCycles])
}

export function getActiveCycle() {
  return delay(store.reviewCycles[0] || null)
}

// --- Per-user review status ---

export function getUserReviewStatus(userId, cycleId) {
  const status = store.userReviewStatuses.find(
    (s) => s.userId === userId && s.cycleId === cycleId
  )
  return delay(status ? { ...status } : null)
}

export function submitSelfRatings(userId, cycleId) {
  const status = store.userReviewStatuses.find(
    (s) => s.userId === userId && s.cycleId === cycleId
  )
  if (!status) return Promise.reject(new Error('Review status not found'))
  const userTasks = store.tasks.filter((t) => t.userId === userId)
  const unrated = userTasks.filter((t) => t.employeeRating == null)
  if (unrated.length > 0) {
    return Promise.reject(new Error(`${unrated.length} tasks still need self-ratings`))
  }
  status.status = 'in_review'
  status.employeeSubmittedAt = new Date().toISOString()
  persist()
  return delay({ ...status })
}

export function signOff(userId, cycleId) {
  const status = store.userReviewStatuses.find(
    (s) => s.userId === userId && s.cycleId === cycleId
  )
  if (!status) return Promise.reject(new Error('Review status not found'))
  const userTasks = store.tasks.filter((t) => t.userId === userId)
  const unrated = userTasks.filter((t) => t.managerRating == null)
  if (unrated.length > 0) {
    return Promise.reject(new Error(`${unrated.length} tasks still need manager ratings`))
  }
  status.status = 'signed_off'
  status.managerSignedOffAt = new Date().toISOString()
  persist()
  return delay({ ...status })
}

export function reopenReview(userId, cycleId) {
  const status = store.userReviewStatuses.find(
    (s) => s.userId === userId && s.cycleId === cycleId
  )
  if (!status) return Promise.reject(new Error('Review status not found'))
  status.status = 'in_review'
  status.managerSignedOffAt = null
  persist()
  return delay({ ...status })
}

// --- Perspectives ---

export function getPerspectives() {
  return delay(store.perspectives.sort((a, b) => a.order - b.order).map((p) => ({ ...p })))
}

export function createPerspective(data) {
  const perspective = {
    id: generateId('persp'),
    title: data.title,
    weightage: data.weightage || 0,
    order: store.perspectives.length,
  }
  store.perspectives.push(perspective)
  persist()
  return delay({ ...perspective })
}

export function updatePerspective(id, data) {
  const persp = store.perspectives.find((p) => p.id === id)
  if (!persp) throw new Error('Perspective not found')
  Object.assign(persp, data)
  persist()
  return delay({ ...persp })
}

export function deletePerspective(id) {
  const idx = store.perspectives.findIndex((p) => p.id === id)
  if (idx === -1) throw new Error('Perspective not found')
  const objIds = store.objectives.filter((o) => o.perspectiveId === id).map((o) => o.id)
  const taskIds = store.tasks.filter((t) => objIds.includes(t.objectiveId)).map((t) => t.id)
  store.comments = store.comments.filter((c) => !taskIds.includes(c.taskId))
  store.tasks = store.tasks.filter((t) => !objIds.includes(t.objectiveId))
  store.objectives = store.objectives.filter((o) => o.perspectiveId !== id)
  store.perspectives.splice(idx, 1)
  persist()
  return delay(undefined)
}

// --- Objectives (per department) ---

export function getObjectives(perspectiveId, departmentId) {
  let objs = store.objectives.filter((o) => o.perspectiveId === perspectiveId)
  if (departmentId) objs = objs.filter((o) => o.departmentId === departmentId)
  return delay(objs.sort((a, b) => a.order - b.order).map((o) => ({ ...o })))
}

export function getAllObjectives(departmentId) {
  let objs = store.objectives
  if (departmentId) objs = objs.filter((o) => o.departmentId === departmentId)
  return delay(objs.sort((a, b) => a.order - b.order).map((o) => ({ ...o })))
}

export function createObjective(data) {
  const existing = store.objectives.filter(
    (o) => o.perspectiveId === data.perspectiveId && o.departmentId === data.departmentId
  )
  const objective = {
    id: generateId('obj'),
    departmentId: data.departmentId,
    perspectiveId: data.perspectiveId,
    title: data.title,
    description: data.description || '',
    target: data.target || '',
    weightage: data.weightage || 0,
    order: existing.length,
  }
  store.objectives.push(objective)
  persist()
  return delay({ ...objective })
}

export function updateObjective(id, data) {
  const obj = store.objectives.find((o) => o.id === id)
  if (!obj) throw new Error('Objective not found')
  Object.assign(obj, data)
  persist()
  return delay({ ...obj })
}

export function deleteObjective(id) {
  const idx = store.objectives.findIndex((o) => o.id === id)
  if (idx === -1) throw new Error('Objective not found')
  const taskIds = store.tasks.filter((t) => t.objectiveId === id).map((t) => t.id)
  store.comments = store.comments.filter((c) => !taskIds.includes(c.taskId))
  store.tasks = store.tasks.filter((t) => t.objectiveId !== id)
  store.objectives.splice(idx, 1)
  persist()
  return delay(undefined)
}

// --- Tasks (per user) ---

export function getTasks(objectiveId, userId) {
  let tasks = store.tasks.filter((t) => t.objectiveId === objectiveId)
  if (userId) tasks = tasks.filter((t) => t.userId === userId)
  return delay(tasks.sort((a, b) => a.order - b.order).map((t) => ({ ...t })))
}

export function getAllTasks(userId) {
  let tasks = store.tasks
  if (userId) tasks = tasks.filter((t) => t.userId === userId)
  return delay(tasks.sort((a, b) => a.order - b.order).map((t) => ({ ...t })))
}

export function createTask(data) {
  const existing = store.tasks.filter((t) => t.objectiveId === data.objectiveId && t.userId === data.userId)
  const task = {
    id: generateId('task'),
    objectiveId: data.objectiveId,
    userId: data.userId || null,
    title: data.title,
    weightage: data.weightage || 0,
    status: 'not_started',
    dueDate: data.dueDate || '',
    order: existing.length,
    employeeRating: null,
    managerRating: null,
    finalRating: null,
  }
  store.tasks.push(task)
  persist()
  return delay({ ...task })
}

export function updateTask(id, data) {
  const task = store.tasks.find((t) => t.id === id)
  if (!task) throw new Error('Task not found')
  Object.assign(task, data)
  persist()
  return delay({ ...task })
}

export function deleteTask(id) {
  const idx = store.tasks.findIndex((t) => t.id === id)
  if (idx === -1) throw new Error('Task not found')
  store.comments = store.comments.filter((c) => c.taskId !== id)
  store.tasks.splice(idx, 1)
  persist()
  return delay(undefined)
}

// --- Ratings ---

export function setEmployeeRating(taskId, rating) {
  const task = store.tasks.find((t) => t.id === taskId)
  if (!task) throw new Error('Task not found')
  task.employeeRating = rating
  persist()
  return delay({ ...task })
}

export function setManagerRating(taskId, rating) {
  const task = store.tasks.find((t) => t.id === taskId)
  if (!task) throw new Error('Task not found')
  task.managerRating = rating
  persist()
  return delay({ ...task })
}

export function setFinalRating(taskId, rating) {
  const task = store.tasks.find((t) => t.id === taskId)
  if (!task) throw new Error('Task not found')
  task.finalRating = rating
  persist()
  return delay({ ...task })
}

// --- Comments ---

export function getComments(taskId) {
  return delay(
    store.comments
      .filter((c) => c.taskId === taskId)
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
      .map((c) => ({ ...c }))
  )
}

export function addComment(taskId, authorId, text) {
  const comment = {
    id: generateId('comment'),
    taskId,
    authorId,
    text,
    timestamp: new Date().toISOString(),
  }
  store.comments.push(comment)
  persist()
  return delay({ ...comment })
}
