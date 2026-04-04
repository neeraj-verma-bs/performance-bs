/**
 * Pure hierarchy graph + mapping helpers for the organization / project trees.
 * Used by HierarchyView and api visibility helpers.
 */

export function mapUserToPerson(u, store) {
  const dept = store.departments.find((d) => d.id === u.departmentId)
  const initials = u.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
  const bgMatch = u.avatarUrl?.match(/background=([A-Fa-f0-9]+)/)
  const bgColor = bgMatch ? `#${bgMatch[1]}` : '#666'
  return {
    id: u.id.replace('user-', ''),
    name: u.name,
    initials,
    title: u.title,
    dept: dept?.name || 'Unknown',
    managerId: u.managerId?.replace('user-', '') || null,
    gradient: `linear-gradient(135deg, ${bgColor}, ${bgColor}dd)`,
  }
}

export function mapAssignmentToRow(a, store) {
  const userTasks = store.tasks.filter((t) => t.userId === a.userId)
  const completedCount = userTasks.filter((t) => t.status === 'completed').length
  const completion = userTasks.length > 0 ? Math.round((completedCount / userTasks.length) * 100) : 0
  const reviewStatus = store.userReviewStatuses.find((s) => s.userId === a.userId)
  const ws =
    reviewStatus?.status === 'in_review' ? 'submitted' : reviewStatus?.status || 'draft'
  return {
    personId: a.userId.replace('user-', ''),
    projectId: a.projectId,
    role: a.role,
    reportsTo: a.reportsTo?.replace('user-', '') || null,
    completion,
    ws,
    mt: a.mt,
    alerts: a.alerts,
  }
}

export function getPersonStats(personId, assignments) {
  const rows = assignments.filter((a) => a.personId === personId)
  if (rows.length === 0) return { completion: 0, ws: 'draft', mt: true, alerts: false }
  const completion = Math.round(rows.reduce((s, a) => s + a.completion, 0) / rows.length)
  const wsPriority = { draft: 0, submitted: 1, signed_off: 2 }
  const ws = rows.reduce(
    (worst, a) => (wsPriority[a.ws] < wsPriority[worst] ? a.ws : worst),
    'signed_off',
  )
  const mt = rows.every((a) => a.mt)
  const alerts = rows.some((a) => a.alerts)
  return { completion, ws, mt, alerts }
}

/** Walk RM chain upward from viewer; true if candidate is on that chain (parent/skip-level above viewer). */
function isRmAncestorOfViewer(ancestorShortId, viewerShortId, peopleById) {
  let id = viewerShortId
  while (id) {
    const p = peopleById.get(id)
    if (!p?.managerId) return false
    if (p.managerId === ancestorShortId) return true
    id = p.managerId
  }
  return false
}

/** Walk project reportsTo chain upward from viewer; true if candidate is above viewer in this project. */
function isProjectAncestorOfViewer(ancestorShortId, viewerShortId, projAssignments) {
  const byPerson = new Map(projAssignments.map((a) => [a.personId, a]))
  let cur = viewerShortId
  while (cur) {
    const a = byPerson.get(cur)
    if (!a?.reportsTo) return false
    if (a.reportsTo === ancestorShortId) return true
    cur = a.reportsTo
  }
  return false
}

/**
 * Scoped "My Team": hidden parents create extra top-level roots beside the viewer.
 * Re-attach only orphan roots that are not above the viewer in the visible chain.
 */
function mergeParallelRootsUnderViewer(roots, nodeMap, scopeViewerShortId, shouldMergeRoot) {
  if (!scopeViewerShortId || !nodeMap[scopeViewerShortId]) return roots
  const viewerNode = nodeMap[scopeViewerShortId]
  const toMerge = roots.filter(
    (r) => r.person.id !== scopeViewerShortId && shouldMergeRoot(r),
  )
  if (toMerge.length === 0) return roots
  toMerge.forEach((o) => {
    if (!viewerNode.children.includes(o)) viewerNode.children.push(o)
  })
  const remaining = roots.filter((r) => !toMerge.includes(r))
  if (remaining.length === 0) return [viewerNode]
  return remaining
}

/**
 * Company (RM) tree from managerId links.
 * @param {Array<{ id: string, managerId: string|null, [k:string]: any }>} people
 * @param {Array<{ personId: string, projectId: string, completion: number, ws: string, mt: boolean, alerts: boolean }>} assignments
 * @param {{ scopeViewerShortId?: string|null }} [options]
 */
export function buildCompanyTree(people, assignments, options = {}) {
  const { scopeViewerShortId } = options
  const nodeMap = {}
  people.forEach((p) => {
    const stats = getPersonStats(p.id, assignments)
    nodeMap[p.id] = {
      person: p,
      role: null,
      completion: stats.completion,
      ws: stats.ws,
      mt: stats.mt,
      alerts: stats.alerts,
      children: [],
    }
  })
  let roots = []
  people.forEach((p) => {
    if (p.managerId && nodeMap[p.managerId]) {
      nodeMap[p.managerId].children.push(nodeMap[p.id])
    } else {
      roots.push(nodeMap[p.id])
    }
  })
  if (scopeViewerShortId) {
    const peopleById = new Map(people.map((p) => [p.id, p]))
    roots = mergeParallelRootsUnderViewer(roots, nodeMap, scopeViewerShortId, (r) => {
      if (r.person.id === scopeViewerShortId) return false
      return !isRmAncestorOfViewer(r.person.id, scopeViewerShortId, peopleById)
    })
  }
  function assignRoles(nodes, depth) {
    const role = `l${Math.min(depth, 4)}`
    nodes.forEach((n) => {
      n.role = role
      assignRoles(n.children, depth + 1)
    })
  }
  assignRoles(roots, 1)
  return roots
}

/**
 * Project tree from assignment reportsTo edges.
 * @param {{ scopeViewerShortId?: string|null }} [options]
 */
export function buildProjectTree(projectId, people, assignments, getPerson, options = {}) {
  const { scopeViewerShortId } = options
  const projAssignments = assignments.filter((a) => a.projectId === projectId)
  const nodeMap = {}
  projAssignments.forEach((a) => {
    const person = getPerson(a.personId)
    if (!person) return
    nodeMap[a.personId] = {
      person,
      role: a.role,
      completion: a.completion,
      ws: a.ws,
      mt: a.mt,
      alerts: a.alerts,
      children: [],
    }
  })
  let roots = []
  projAssignments.forEach((a) => {
    if (!nodeMap[a.personId]) return
    if (a.reportsTo && nodeMap[a.reportsTo]) {
      nodeMap[a.reportsTo].children.push(nodeMap[a.personId])
    } else {
      roots.push(nodeMap[a.personId])
    }
  })
  if (scopeViewerShortId) {
    roots = mergeParallelRootsUnderViewer(roots, nodeMap, scopeViewerShortId, (r) => {
      if (r.person.id === scopeViewerShortId) return false
      return !isProjectAncestorOfViewer(r.person.id, scopeViewerShortId, projAssignments)
    })
  }
  return roots
}

/** Collect RM scope: self and descendants by managerId only (no managers above the viewer). */
export function collectRmScopeUserIds(scopeUserId, users) {
  const rmUserIds = new Set([scopeUserId])
  function collectReports(managerId) {
    users.filter((u) => u.managerId === managerId).forEach((u) => {
      rmUserIds.add(u.id)
      collectReports(u.id)
    })
  }
  collectReports(scopeUserId)
  return rmUserIds
}

/**
 * PM scope per project: transitive downline along reportsTo within each project only
 * (no project leads above the viewer).
 */
export function collectPmScopeUserIds(scopeUserId, projectAssignments) {
  const userProjectIds = [
    ...new Set(projectAssignments.filter((a) => a.userId === scopeUserId).map((a) => a.projectId)),
  ]
  const pmUserIds = new Set()

  for (const projectId of userProjectIds) {
    const projAssignments = projectAssignments.filter((a) => a.projectId === projectId)

    function collectDown(uid) {
      pmUserIds.add(uid)
      projAssignments.filter((a) => a.reportsTo === uid).forEach((a) => collectDown(a.userId))
    }
    collectDown(scopeUserId)
  }
  return pmUserIds
}

/** Full org when scopeUserId is null; otherwise scoped RM ∪ PM subtree. */
export function computeHierarchyPayload(store, scopeUserId) {
  const isScoped = scopeUserId != null

  if (!isScoped) {
    const people = store.users.map((u) => mapUserToPerson(u, store))
    const projects = store.projects.map((p) => ({ ...p }))
    const assignments = store.projectAssignments.map((a) => mapAssignmentToRow(a, store))
    return {
      isScoped: false,
      people,
      projects,
      assignments,
      rmPeopleIds: null,
      pmPeopleIds: null,
    }
  }

  const rmUserIds = collectRmScopeUserIds(scopeUserId, store.users)
  const pmUserIds = collectPmScopeUserIds(scopeUserId, store.projectAssignments)

  const allIds = new Set([...rmUserIds, ...pmUserIds])
  const people = store.users.filter((u) => allIds.has(u.id)).map((u) => mapUserToPerson(u, store))

  const userProjectIds = store.projectAssignments
    .filter((a) => a.userId === scopeUserId)
    .map((a) => a.projectId)

  const projects = store.projects.filter((p) => userProjectIds.includes(p.id)).map((p) => ({ ...p }))

  const assignments = store.projectAssignments
    .filter((a) => userProjectIds.includes(a.projectId) && pmUserIds.has(a.userId))
    .map((a) => mapAssignmentToRow(a, store))

  const rmShortIds = new Set([...rmUserIds].map((id) => id.replace('user-', '')))
  const pmShortIds = new Set([...pmUserIds].map((id) => id.replace('user-', '')))

  return {
    isScoped: true,
    people,
    projects,
    assignments,
    rmPeopleIds: [...rmShortIds],
    pmPeopleIds: [...pmShortIds],
  }
}

export function filterPeopleForViewMode(allPeople, viewMode, isScoped, rmPeopleIds, pmPeopleIds) {
  if (!isScoped) return allPeople
  const ids = viewMode === 'company' ? new Set(rmPeopleIds) : new Set(pmPeopleIds)
  return allPeople.filter((p) => ids.has(p.id))
}

export function filterCompanyTree(nodes, activeDeptFilters, searchQuery) {
  if (activeDeptFilters.size === 0 && !searchQuery) return nodes
  return nodes.reduce((acc, node) => {
    const deptMatch = activeDeptFilters.size === 0 || activeDeptFilters.has(node.person.dept)
    const searchMatch =
      !searchQuery ||
      node.person.name.toLowerCase().includes(searchQuery) ||
      node.person.title.toLowerCase().includes(searchQuery)
    const filteredChildren = filterCompanyTree(node.children, activeDeptFilters, searchQuery)
    if ((deptMatch && searchMatch) || filteredChildren.length > 0) {
      acc.push({ ...node, children: filteredChildren })
    }
    return acc
  }, [])
}
