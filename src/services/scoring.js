/**
 * Get the effective rating for a task.
 * Priority: finalRating > null (no combined score if only employee/manager exist)
 */
export function getEffectiveRating(task) {
  if (task.finalRating != null) return task.finalRating
  return null
}

/**
 * Compute weighted score for an objective from its tasks.
 * Returns null if any task lacks an effective rating.
 */
export function computeObjectiveScore(tasks) {
  if (tasks.length === 0) return null
  let score = 0
  for (const task of tasks) {
    const rating = getEffectiveRating(task)
    if (rating == null) return null
    score += rating * (task.weightage / 100)
  }
  return Math.round(score * 100) / 100
}

/**
 * Compute weighted score for a perspective from its objectives' scores.
 */
export function computePerspectiveScore(objectives, tasksByObjectiveId) {
  if (objectives.length === 0) return null
  let score = 0
  let allScored = true
  for (const obj of objectives) {
    const tasks = tasksByObjectiveId[obj.id] || []
    const objScore = computeObjectiveScore(tasks)
    if (objScore == null) {
      allScored = false
      continue
    }
    score += objScore * (obj.weightage / 100)
  }
  return allScored ? Math.round(score * 100) / 100 : null
}

/**
 * Compute overall score across all perspectives.
 */
export function computeOverallScore(perspectives, objectivesByPerspId, tasksByObjectiveId) {
  if (perspectives.length === 0) return null
  let score = 0
  let allScored = true
  for (const persp of perspectives) {
    const objectives = objectivesByPerspId[persp.id] || []
    const perspScore = computePerspectiveScore(objectives, tasksByObjectiveId)
    if (perspScore == null) {
      allScored = false
      continue
    }
    score += perspScore * (persp.weightage / 100)
  }
  return allScored ? Math.round(score * 100) / 100 : null
}

/**
 * Compute employee-only weighted score for an objective (using employeeRating).
 */
export function computeObjectiveEmployeeScore(tasks) {
  if (tasks.length === 0) return null
  let score = 0
  for (const task of tasks) {
    if (task.employeeRating == null) return null
    score += task.employeeRating * (task.weightage / 100)
  }
  return Math.round(score * 100) / 100
}

/**
 * Compute manager-only weighted score for an objective (using managerRating).
 */
export function computeObjectiveManagerScore(tasks) {
  if (tasks.length === 0) return null
  let score = 0
  for (const task of tasks) {
    if (task.managerRating == null) return null
    score += task.managerRating * (task.weightage / 100)
  }
  return Math.round(score * 100) / 100
}
