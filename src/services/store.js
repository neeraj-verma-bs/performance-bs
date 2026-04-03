import { USERS, REVIEW_CYCLES, PERSPECTIVES, OBJECTIVES, TASKS, COMMENTS } from './seed'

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
    users: clone(USERS),
    reviewCycles: clone(REVIEW_CYCLES),
    perspectives: clone(PERSPECTIVES),
    objectives: clone(OBJECTIVES),
    tasks: clone(TASKS),
    comments: clone(COMMENTS),
  }
}

const stored = loadFromStorage()
const store = stored || seedData()

// Persist initial seed if first load
if (!stored) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

// ID counter — persist so IDs never collide across sessions
let nextId = Number(localStorage.getItem(ID_KEY)) || 100

export function generateId(prefix) {
  nextId += 1
  localStorage.setItem(ID_KEY, String(nextId))
  return `${prefix}-${nextId}`
}

export function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export default store
