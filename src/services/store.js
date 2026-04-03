import { USERS, REVIEW_CYCLES, PERSPECTIVES, OBJECTIVES, TASKS, COMMENTS } from './seed'

let nextId = 100

export function generateId(prefix) {
  nextId += 1
  return `${prefix}-${nextId}`
}

function clone(data) {
  return JSON.parse(JSON.stringify(data))
}

const store = {
  users: clone(USERS),
  reviewCycles: clone(REVIEW_CYCLES),
  perspectives: clone(PERSPECTIVES),
  objectives: clone(OBJECTIVES),
  tasks: clone(TASKS),
  comments: clone(COMMENTS),
}

export default store
