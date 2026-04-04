import { DEPARTMENTS, USERS, PROJECTS, PROJECT_ASSIGNMENTS, REVIEW_CYCLES, USER_REVIEW_STATUSES, PERSPECTIVES, OBJECTIVES, TASKS, COMMENTS } from './seed'

const STORAGE_KEY = 'bigstep_performance_data'
const ID_KEY = 'bigstep_next_id'

function clone(data) {
  return JSON.parse(JSON.stringify(data))
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // corrupted data — fall through to seed
  }
  return null
}

function seedData() {
  return {
    departments: clone(DEPARTMENTS),
    users: clone(USERS),
    projects: clone(PROJECTS),
    projectAssignments: clone(PROJECT_ASSIGNMENTS),
    reviewCycles: clone(REVIEW_CYCLES),
    userReviewStatuses: clone(USER_REVIEW_STATUSES),
    perspectives: clone(PERSPECTIVES),
    objectives: clone(OBJECTIVES),
    tasks: clone(TASKS),
    comments: clone(COMMENTS),
  }
}

const stored = loadFromStorage()
const store = stored || seedData()

// Migration: add missing fields for older localStorage data
if (!store.departments) store.departments = clone(DEPARTMENTS)
if (!store.userReviewStatuses) store.userReviewStatuses = clone(USER_REVIEW_STATUSES)
if (!store.projects) store.projects = clone(PROJECTS)
if (!store.projectAssignments) store.projectAssignments = clone(PROJECT_ASSIGNMENTS)

if (!stored) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

let nextId = Number(localStorage.getItem(ID_KEY)) || 500

export function generateId(prefix) {
  nextId += 1
  localStorage.setItem(ID_KEY, String(nextId))
  return `${prefix}-${nextId}`
}

export function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export default store
