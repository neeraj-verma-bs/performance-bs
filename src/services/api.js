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

// --- Review Cycles ---

export function getReviewCycles() {
  return delay([...store.reviewCycles])
}

export function getReviewCycle(id) {
  const cycle = store.reviewCycles.find((c) => c.id === id)
  return delay(cycle || null)
}

export function submitSelfRatings(cycleId, userId) {
  const cycle = store.reviewCycles.find((c) => c.id === cycleId)
  if (!cycle) throw new Error('Cycle not found')
  const userObjIds = store.objectives.filter((o) => o.userId === userId).map((o) => o.id)
  const userTasks = store.tasks.filter((t) => userObjIds.includes(t.objectiveId))
  const unrated = userTasks.filter((t) => t.employeeRating == null)
  if (unrated.length > 0) {
    return Promise.reject(new Error(`${unrated.length} tasks still need employee ratings`))
  }
  cycle.status = 'in_review'
  cycle.employeeSubmittedAt = new Date().toISOString()
  persist()
  return delay({ ...cycle })
}

export function signOff(cycleId, userId) {
  const cycle = store.reviewCycles.find((c) => c.id === cycleId)
  if (!cycle) throw new Error('Cycle not found')
  const userObjIds = store.objectives.filter((o) => o.userId === userId).map((o) => o.id)
  const userTasks = store.tasks.filter((t) => userObjIds.includes(t.objectiveId))
  const unrated = userTasks.filter((t) => t.managerRating == null)
  if (unrated.length > 0) {
    return Promise.reject(new Error(`${unrated.length} tasks still need manager ratings`))
  }
  cycle.status = 'signed_off'
  cycle.managerSignedOffAt = new Date().toISOString()
  persist()
  return delay({ ...cycle })
}

export function reopenReview(cycleId) {
  const cycle = store.reviewCycles.find((c) => c.id === cycleId)
  if (!cycle) throw new Error('Cycle not found')
  cycle.status = 'in_review'
  cycle.managerSignedOffAt = null
  persist()
  return delay({ ...cycle })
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
  store.tasks = store.tasks.filter((t) => !objIds.includes(t.objectiveId))
  store.comments = store.comments.filter(
    (c) => !store.tasks.some((t) => objIds.includes(t.objectiveId) && t.id === c.taskId)
  )
  store.objectives = store.objectives.filter((o) => o.perspectiveId !== id)
  store.perspectives.splice(idx, 1)
  persist()
  return delay(undefined)
}

// --- Objectives ---

export function getObjectives(perspectiveId) {
  return delay(
    store.objectives
      .filter((o) => o.perspectiveId === perspectiveId)
      .sort((a, b) => a.order - b.order)
      .map((o) => ({ ...o }))
  )
}

export function getAllObjectives(userId) {
  let objs = store.objectives
  if (userId) objs = objs.filter((o) => o.userId === userId)
  return delay(objs.sort((a, b) => a.order - b.order).map((o) => ({ ...o })))
}

export function createObjective(data) {
  const existing = store.objectives.filter((o) => o.perspectiveId === data.perspectiveId && o.userId === data.userId)
  const objective = {
    id: generateId('obj'),
    userId: data.userId || null,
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

// --- Tasks ---

export function getTasks(objectiveId) {
  return delay(
    store.tasks
      .filter((t) => t.objectiveId === objectiveId)
      .sort((a, b) => a.order - b.order)
      .map((t) => ({ ...t }))
  )
}

export function getAllTasks(userId) {
  let tasks = store.tasks
  if (userId) {
    const userObjIds = store.objectives.filter((o) => o.userId === userId).map((o) => o.id)
    tasks = tasks.filter((t) => userObjIds.includes(t.objectiveId))
  }
  return delay(tasks.sort((a, b) => a.order - b.order).map((t) => ({ ...t })))
}

export function createTask(data) {
  const existing = store.tasks.filter((t) => t.objectiveId === data.objectiveId)
  const task = {
    id: generateId('task'),
    objectiveId: data.objectiveId,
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
