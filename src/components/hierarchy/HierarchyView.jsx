import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router'
import store from '../../services/store'
import { useBasePath } from '../../hooks/useBasePath'
import {
  computeHierarchyPayload,
  filterPeopleForViewMode,
  buildCompanyTree,
  buildProjectTree,
  filterCompanyTree,
} from '../../services/hierarchyData'
import '../../pages/hierarchy.css'

const ROLE_CONFIG = {
  l1: { label: 'Level 1', bg: 'var(--red-bg)', color: 'var(--red-dark)', sort: 0 },
  l2: { label: 'Level 2', bg: 'var(--primary-bg)', color: 'var(--primary)', sort: 1 },
  l3: { label: 'Level 3', bg: 'var(--green-bg)', color: 'var(--green-dark)', sort: 2 },
  l4: { label: 'Level 4', bg: 'var(--cyan-bg)', color: 'var(--cyan)', sort: 3 },
}

const WS_CONFIG = {
  draft: { label: 'Draft', cls: 'wf-draft' },
  submitted: { label: 'Submitted', cls: 'wf-submitted' },
  signed_off: { label: 'Signed Off', cls: 'wf-signed' },
}

function getCompletionColor(pct) {
  if (pct >= 80) return { color: '#22C55E', border: '#22C55E', bg: 'rgba(34,197,94,0.08)' }
  if (pct >= 50) return { color: '#F59E0B', border: '#F59E0B', bg: 'rgba(245,158,11,0.08)' }
  return { color: '#EF4444', border: '#EF4444', bg: 'rgba(239,68,68,0.08)' }
}

function WorkflowBadge({ ws }) {
  const cfg = WS_CONFIG[ws]
  if (!cfg) return null
  return <span className={`wf-badge ${cfg.cls}`}>{cfg.label}</span>
}

function AlertIcons({ mt, alerts }) {
  if (mt && !alerts) return null
  return (
    <span className="alert-icons">
      {!mt && (
        <span className="alert-icon" style={{ background: 'var(--orange-bg)' }} title="Meeting not scheduled">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="var(--orange-dark)">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
          </svg>
        </span>
      )}
      {alerts && (
        <span className="alert-icon" style={{ background: 'var(--red-bg)' }} title="Undefined objectives">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="var(--red-dark)">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
          </svg>
        </span>
      )}
    </span>
  )
}

export default function HierarchyView({ scopeUserId = null }) {
  const basePath = useBasePath()
  const navigate = useNavigate()
  const navigateToReview = useCallback(
    (personId) => {
      navigate(`${basePath}/employee/user-${personId}/review`)
    },
    [navigate, basePath],
  )

  const payload = useMemo(() => computeHierarchyPayload(store, scopeUserId), [scopeUserId])
  const {
    isScoped,
    people: allPeopleRaw,
    projects: projectsRaw,
    assignments: allAssignmentsRaw,
    rmPeopleIds,
    pmPeopleIds,
  } = payload

  const scopeUser = scopeUserId ? store.users.find((u) => u.id === scopeUserId) : null
  const pageTitle = isScoped ? 'My Team' : 'Organization Hierarchy'
  const pageSubtitle = isScoped
    ? `${scopeUser?.name || 'Employee'} — reporting & project relationships`
    : 'View team structure, project assignments, and cross-functional roles'
  const rmLabel = isScoped ? 'My Reports' : 'Company'
  const pmLabel = isScoped ? 'My Projects' : 'Projects'

  const scopeViewerShortId = useMemo(
    () => (isScoped && scopeUserId ? scopeUserId.replace('user-', '') : null),
    [isScoped, scopeUserId],
  )

  const [viewMode, setViewMode] = useState('projects')
  const [currentTab, setCurrentTab] = useState('orgchart')
  const [searchInput, setSearchInput] = useState('')
  const searchQuery = searchInput.toLowerCase().trim()
  const [theme, setTheme] = useState(() => localStorage.getItem('hierarchy-theme') || 'default')
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false)
  const [activeProjectFilters, setActiveProjectFilters] = useState(() => new Set())
  const [activeDeptFilters, setActiveDeptFilters] = useState(() => new Set())
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false)
  const [expandedNodes, setExpandedNodes] = useState(() => new Set())
  const [expandedProjects, setExpandedProjects] = useState(() => new Set(projectsRaw.map((p) => p.id)))
  const [dirExpanded, setDirExpanded] = useState(
    () => new Set([...projectsRaw.map((p) => p.id), '_company']),
  )
  const [detailPersonId, setDetailPersonId] = useState(null)
  const [fullscreen, setFullscreen] = useState(null)
  const preFullscreenNodesRef = useRef(null)

  const people = useMemo(
    () =>
      filterPeopleForViewMode(allPeopleRaw, viewMode, isScoped, rmPeopleIds, pmPeopleIds),
    [allPeopleRaw, viewMode, isScoped, rmPeopleIds, pmPeopleIds],
  )
  const assignments = allAssignmentsRaw
  const projects = projectsRaw

  const peopleMap = useMemo(() => new Map(allPeopleRaw.map((p) => [p.id, p])), [allPeopleRaw])
  const getPerson = useCallback((id) => peopleMap.get(id), [peopleMap])

  const departments = useMemo(
    () => [...new Set(people.map((p) => p.dept))].sort(),
    [people],
  )

  const getPersonProjects = useCallback(
    (personId) =>
      assignments
        .filter((a) => a.personId === personId)
        .map((a) => {
          const proj = projects.find((p) => p.id === a.projectId)
          if (!proj) return null
          return { ...proj, role: a.role, completion: a.completion }
        })
        .filter(Boolean),
    [assignments, projects],
  )

  const getProjectMembers = useCallback(
    (projectId) =>
      assignments
        .filter((a) => a.projectId === projectId)
        .map((a) => {
          const p = getPerson(a.personId)
          if (!p) return null
          return { ...p, role: a.role, completion: a.completion }
        })
        .filter(Boolean),
    [assignments, getPerson],
  )

  const matchesPerson = useCallback(
    (person) => {
      if (
        searchQuery &&
        !person.name.toLowerCase().includes(searchQuery) &&
        !person.title.toLowerCase().includes(searchQuery)
      )
        return false
      if (
        activeProjectFilters.size > 0 &&
        !assignments.some(
          (a) => a.personId === person.id && activeProjectFilters.has(a.projectId),
        )
      )
        return false
      return true
    },
    [searchQuery, activeProjectFilters, assignments],
  )

  const matchesProject = useCallback(
    (project) => {
      if (searchQuery) {
        const members = getProjectMembers(project.id)
        const nameMatch =
          project.name.toLowerCase().includes(searchQuery) ||
          project.desc.toLowerCase().includes(searchQuery)
        const memberMatch = members.some((m) => m.name.toLowerCase().includes(searchQuery))
        if (!nameMatch && !memberMatch) return false
      }
      if (activeProjectFilters.size > 0 && !activeProjectFilters.has(project.id)) return false
      return true
    },
    [searchQuery, activeProjectFilters, getProjectMembers],
  )

  const buildCompany = useCallback(
    () =>
      buildCompanyTree(people, assignments, {
        scopeViewerShortId,
      }),
    [people, assignments, scopeViewerShortId],
  )

  const buildProject = useCallback(
    (projectId) =>
      buildProjectTree(projectId, people, assignments, getPerson, {
        scopeViewerShortId,
      }),
    [people, assignments, getPerson, scopeViewerShortId],
  )

  const getAllNodeKeys = useCallback(() => {
    const keys = []
    function walkTree(nodes, projectId) {
      nodes.forEach((node) => {
        if (node.children?.length) {
          keys.push(`${projectId}/${node.person.id}`)
          walkTree(node.children, projectId)
        }
      })
    }
    if (viewMode === 'company') {
      walkTree(buildCompany(), '_company')
    } else {
      projects.forEach((p) => walkTree(buildProject(p.id), p.id))
    }
    return keys
  }, [viewMode, buildCompany, buildProject, projects])

  const allExpanded = useMemo(() => {
    const allKeys = getAllNodeKeys()
    return allKeys.length > 0 && allKeys.every((k) => expandedNodes.has(k))
  }, [expandedNodes, getAllNodeKeys])

  const toggleNodeKey = useCallback(
    (key) => {
      setExpandedNodes((prev) => {
        const n = new Set(prev)
        if (n.has(key)) n.delete(key)
        else n.add(key)
        return n
      })
    },
    [],
  )

  const toggleExpandAll = useCallback(() => {
    setExpandedNodes((prev) => {
      const allKeys = getAllNodeKeys()
      const allExpandedNow = allKeys.length > 0 && allKeys.every((k) => prev.has(k))
      if (allExpandedNow) {
        if (viewMode === 'projects') {
          setExpandedProjects(new Set(projects.map((p) => p.id)))
          setDirExpanded(new Set([...projects.map((p) => p.id)]))
        } else {
          setDirExpanded(new Set(['_company']))
        }
        return new Set()
      }
      const keys = getAllNodeKeys()
      if (viewMode === 'company') {
        setDirExpanded((d) => new Set([...d, '_company', ...keys]))
      } else {
        setExpandedProjects(new Set(projects.map((p) => p.id)))
        setDirExpanded((d) => {
          const n = new Set(d)
          projects.forEach((p) => n.add(p.id))
          keys.forEach((k) => n.add(k))
          return n
        })
      }
      return new Set(keys)
    })
  }, [getAllNodeKeys, viewMode, projects])

  const switchViewMode = (mode) => {
    setViewMode(mode)
    setExpandedNodes(new Set())
    setFilterDropdownOpen(false)
    setThemeDropdownOpen(false)
  }

  function renderVCardInner(node, projectId) {
    const { person, role, completion, ws, mt, alerts } = node
    const isCompany = viewMode === 'company'
    const allProj = getPersonProjects(person.id)
    const tagProjects = isCompany ? allProj : allProj.filter((p) => p.id !== projectId)
    const isMatch = matchesPerson(person)
    const dim = searchQuery && !isMatch ? { opacity: 0.3 } : {}
    const rc = ROLE_CONFIG[role]
    const cc = getCompletionColor(completion)

    return (
      <div className="vcard" style={dim} onClick={() => setDetailPersonId(person.id)} role="presentation">
        <div className="vcard-accent" style={{ background: rc.color }} />
        <div className="vcard-body">
          <div className="vcard-row1">
            <div className="vcard-avatar" style={{ background: person.gradient }}>
              {person.initials}
            </div>
            <div className="vcard-info">
              <div className="vcard-name">{person.name}</div>
              <div className="vcard-title">{person.title}</div>
              {isCompany && (
                <div style={{ fontSize: '0.58rem', color: 'var(--text-disabled)', marginTop: '1px' }}>
                  {person.dept}
                </div>
              )}
            </div>
            <span className="vcard-role-badge" style={{ background: rc.bg, color: rc.color }}>
              {rc.label}
            </span>
          </div>
          {tagProjects.length > 0 && (
            <div className="vcard-tags">
              {tagProjects.map((p) => (
                <span
                  key={p.id}
                  className="vcard-tag"
                  style={{ background: p.bg, color: p.colorDark }}
                >
                  <span className="tag-dot" style={{ background: p.color }} />
                  {p.name}
                </span>
              ))}
            </div>
          )}
          <div className="vcard-footer">
            <span
              className="vcard-completion"
              style={{ color: cc.color, borderColor: cc.border, background: cc.bg }}
            >
              {completion}% complete
            </span>
            <WorkflowBadge ws={ws} />
            <AlertIcons mt={mt} alerts={alerts} />
            <button
              type="button"
              className="vcard-kpi-btn"
              onClick={(e) => {
                e.stopPropagation()
                navigateToReview(person.id)
              }}
              title="Open KPI sheet"
            >
              Open KPI
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    )
  }

  function renderTreeNode(node, projectId) {
    const hasChildren = node.children?.length > 0
    const nodeKey = `${projectId}/${node.person.id}`
    const isOpen = expandedNodes.has(nodeKey)
    return (
      <li key={nodeKey}>
        <div style={{ position: 'relative' }}>
          {renderVCardInner(node, projectId)}
          {hasChildren && (
            <button
              type="button"
              className={`node-toggle ${isOpen ? 'open' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                toggleNodeKey(nodeKey)
              }}
              title={`${isOpen ? 'Collapse' : 'Expand'} (${node.children.length})`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
              </svg>
              <span className="node-toggle-count">{node.children.length}</span>
            </button>
          )}
        </div>
        {hasChildren && isOpen && (
          <ul>{node.children.map((child) => renderTreeNode(child, projectId))}</ul>
        )}
      </li>
    )
  }

  function renderProjectTree(project) {
    const tree = buildProject(project.id)
    const isExpanded = expandedProjects.has(project.id)
    const total = assignments.filter((a) => a.projectId === project.id).length

    return (
      <div key={project.id} className="org-project-tree" style={{ borderLeft: `4px solid ${project.color}` }}>
        <div
          className="org-project-header"
          onClick={() =>
            setExpandedProjects((prev) => {
              const n = new Set(prev)
              if (n.has(project.id)) n.delete(project.id)
              else n.add(project.id)
              return n
            })
          }
          style={{ cursor: 'pointer' }}
        >
          <div
            className="project-icon-box"
            style={{ background: project.bg, width: 32, height: 32, borderRadius: 8 }}
          >
            <svg fill={project.color} viewBox="0 0 24 24" style={{ width: 16, height: 16 }} dangerouslySetInnerHTML={{ __html: project.icon }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '-0.2px' }}>
              {project.name}
              <span style={{ fontSize: '0.65rem', fontWeight: 500, color: 'var(--text-disabled)', marginLeft: 6 }}>
                {total} members
              </span>
            </div>
          </div>
          <span
            style={{
              fontSize: '0.62rem',
              fontWeight: 600,
              color: project.statusColor,
              padding: '2px 8px',
              borderRadius: 4,
              background: `${project.statusColor}14`,
            }}
          >
            {project.status}
          </span>
          <button
            type="button"
            className="fullscreen-btn"
            onClick={(e) => {
              e.stopPropagation()
              openProjectFullscreen(project.id)
            }}
            title="View fullscreen"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
          <div
            style={{
              color: 'var(--text-disabled)',
              transition: 'transform 200ms',
              transform: `rotate(${isExpanded ? 0 : -90}deg)`,
              marginLeft: 4,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
            </svg>
          </div>
        </div>
        {isExpanded && (
          <div className="otree">
            <ul>{tree.map((root) => renderTreeNode(root, project.id))}</ul>
          </div>
        )}
      </div>
    )
  }

  function openProjectFullscreen(projectId) {
    const project = projects.find((p) => p.id === projectId)
    if (!project) return
    const tree = buildProject(projectId)
    preFullscreenNodesRef.current = new Set(expandedNodes)
    const expandAll = (nodes, pid) => {
      const s = new Set()
      function walk(ns) {
        ns.forEach((node) => {
          if (node.children?.length) {
            s.add(`${pid}/${node.person.id}`)
            walk(node.children)
          }
        })
      }
      walk(nodes)
      return s
    }
    setExpandedNodes((prev) => new Set([...prev, ...expandAll(tree, projectId)]))
    setFullscreen({
      type: 'project',
      projectId,
      title: project.name,
      subtitle: `${assignments.filter((a) => a.projectId === projectId).length} members`,
      iconBg: project.bg,
      icon: (
        <svg fill={project.color} viewBox="0 0 24 24" style={{ width: 16, height: 16 }} dangerouslySetInnerHTML={{ __html: project.icon }} />
      ),
      tree,
      projectIdForTree: projectId,
    })
  }

  function openCompanyFullscreen() {
    const tree = filterCompanyTree(buildCompany(), activeDeptFilters, searchQuery)
    preFullscreenNodesRef.current = new Set(expandedNodes)
    const expandAll = (nodes, pid) => {
      const s = new Set()
      function walk(ns) {
        ns.forEach((node) => {
          if (node.children?.length) {
            s.add(`${pid}/${node.person.id}`)
            walk(node.children)
          }
        })
      }
      walk(nodes)
      return s
    }
    setExpandedNodes((prev) => new Set([...prev, ...expandAll(tree, '_company')]))
    setFullscreen({
      type: 'company',
      title: 'Company Hierarchy',
      subtitle: `${people.length} members`,
      iconBg: 'var(--primary-bg)',
      icon: (
        <svg fill="var(--primary)" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}>
          <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
        </svg>
      ),
      tree,
      projectIdForTree: '_company',
    })
  }

  function closeFullscreen() {
    setFullscreen(null)
    if (preFullscreenNodesRef.current) {
      setExpandedNodes(preFullscreenNodesRef.current)
      preFullscreenNodesRef.current = null
    }
  }

  const orgChartCompany = () => {
    const tree = filterCompanyTree(buildCompany(), activeDeptFilters, searchQuery)
    if (tree.length === 0) {
      return (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z" />
          </svg>
          <div className="empty-state-text">No people found</div>
          <div className="empty-state-sub">Try adjusting your search or filters</div>
        </div>
      )
    }
    return (
      <div className="org-chart-grid">
        <div className="org-project-tree" style={{ borderLeft: '4px solid var(--primary)' }}>
          <div className="org-project-header">
            <div className="project-icon-box" style={{ background: 'var(--primary-bg)', width: 32, height: 32, borderRadius: 8 }}>
              <svg fill="var(--primary)" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}>
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '-0.2px' }}>
                Company Hierarchy
                <span style={{ fontSize: '0.65rem', fontWeight: 500, color: 'var(--text-disabled)', marginLeft: 6 }}>
                  {people.length} members
                </span>
              </div>
            </div>
            <button type="button" className="fullscreen-btn" onClick={openCompanyFullscreen} title="View fullscreen">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </button>
          </div>
          <div className="otree">
            <ul>{tree.map((root) => renderTreeNode(root, '_company'))}</ul>
          </div>
        </div>
      </div>
    )
  }

  const orgChartProjects = () => {
    const filtered = projects.filter(matchesProject)
    if (filtered.length === 0) {
      return (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z" />
          </svg>
          <div className="empty-state-text">No projects found</div>
          <div className="empty-state-sub">Try adjusting your search or filters</div>
        </div>
      )
    }
    return <div className="org-chart-grid">{filtered.map((p) => renderProjectTree(p))}</div>
  }

  function toggleDir(key) {
    setDirExpanded((prev) => {
      const n = new Set(prev)
      if (n.has(key)) n.delete(key)
      else n.add(key)
      return n
    })
  }

  function renderDirNode(node, projectId, projectColor, depth) {
    const person = node.person
    const rc = ROLE_CONFIG[node.role]
    const cc = getCompletionColor(node.completion)
    const hasChildren = node.children?.length > 0
    const key = `${projectId}/${person.id}`
    const isOpen = dirExpanded.has(key)
    const chevronSvg = (
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
      </svg>
    )

    return (
      <div key={key}>
        <div
          className="dir-item"
          style={{ '--depth': depth }}
          onClick={(e) => {
            if (hasChildren) {
              e.stopPropagation()
              toggleDir(key)
            } else setDetailPersonId(person.id)
          }}
        >
          <div className={`dir-toggle ${isOpen ? 'open' : ''} ${!hasChildren ? 'empty' : ''}`}>{chevronSvg}</div>
          {hasChildren ? (
            <svg className="dir-icon" viewBox="0 0 24 24" fill={projectColor}>
              <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
            </svg>
          ) : (
            <svg className="dir-icon" viewBox="0 0 24 24" fill={rc.color}>
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z" />
            </svg>
          )}
          <div className="dir-avatar" style={{ background: person.gradient }}>
            {person.initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="dir-name">{person.name}</div>
            <div className="dir-meta">{person.title}</div>
          </div>
          <div className="dir-right">
            <span className="dir-pct" style={{ color: cc.color, borderColor: cc.border, background: cc.bg }}>
              {node.completion}%
            </span>
            <WorkflowBadge ws={node.ws} />
            <AlertIcons mt={node.mt} alerts={node.alerts} />
            <span className="dir-badge" style={{ background: rc.bg, color: rc.color }}>
              {rc.label}
            </span>
          </div>
        </div>
        {hasChildren && isOpen && node.children.map((c) => renderDirNode(c, projectId, projectColor, depth + 1))}
      </div>
    )
  }

  const directoryCompany = () => {
    const tree = filterCompanyTree(buildCompany(), activeDeptFilters, searchQuery)
    if (tree.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-state-text">No people found</div>
        </div>
      )
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="dir-container">
          <div
            className="dir-item"
            style={{ '--depth': 0, background: 'rgba(145,158,171,0.03)', fontWeight: 700 }}
            onClick={(e) => {
              e.stopPropagation()
              toggleDir('_company')
            }}
          >
            <div className={`dir-toggle ${dirExpanded.has('_company') ? 'open' : ''}`}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </div>
            <svg className="dir-icon" viewBox="0 0 24 24" fill="var(--primary)" style={{ width: 22, height: 22 }}>
              <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
            </svg>
            <div style={{ flex: 1 }}>
              <span className="dir-name" style={{ fontSize: '0.92rem' }}>
                Company Hierarchy
              </span>{' '}
              <span className="dir-meta" style={{ marginLeft: 6 }}>
                {people.length} members
              </span>
            </div>
          </div>
          {dirExpanded.has('_company') && tree.map((root) => renderDirNode(root, '_company', 'var(--primary)', 1))}
        </div>
      </div>
    )
  }

  const directoryProjects = () => {
    const filtered = projects.filter(matchesProject)
    if (filtered.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-state-text">No projects found</div>
        </div>
      )
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map((project) => {
          const tree = buildProject(project.id)
          const isOpen = dirExpanded.has(project.id)
          return (
            <div key={project.id} className="dir-container">
              <div
                className="dir-item"
                style={{ '--depth': 0, background: 'rgba(145,158,171,0.03)', fontWeight: 700 }}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleDir(project.id)
                }}
              >
                <div className={`dir-toggle ${isOpen ? 'open' : ''}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </div>
                <svg className="dir-icon" viewBox="0 0 24 24" fill={project.color} style={{ width: 22, height: 22 }}>
                  <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                </svg>
                <div style={{ flex: 1 }}>
                  <span className="dir-name" style={{ fontSize: '0.92rem' }}>
                    {project.name}
                  </span>{' '}
                  <span className="dir-meta" style={{ marginLeft: 6 }}>
                    {assignments.filter((a) => a.projectId === project.id).length} members
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    color: project.statusColor,
                    padding: '2px 8px',
                    borderRadius: 4,
                    background: `${project.statusColor}14`,
                  }}
                >
                  {project.status}
                </span>
              </div>
              {isOpen && tree.map((root) => renderDirNode(root, project.id, project.color, 1))}
            </div>
          )
        })}
      </div>
    )
  }

  function isNodeExpanded(projectId, personId) {
    return expandedNodes.has(`${projectId}/${personId}`)
  }

  function buildTableRows(nodes, depth, parentTrail, projectId) {
    const rows = []
    nodes.forEach((node, i) => {
      const isLast = i === nodes.length - 1
      const hasCh = node.children?.length > 0
      const isOpen = hasCh && isNodeExpanded(projectId, node.person.id)
      const trail = [...parentTrail, { depth, isLast }]
      rows.push({
        person: node.person,
        role: node.role,
        completion: node.completion,
        ws: node.ws,
        mt: node.mt,
        alerts: node.alerts,
        depth,
        trail,
        isLast,
        hasChildren: hasCh,
        isOpen,
        childCount: hasCh ? node.children.length : 0,
        projectId,
      })
      if (isOpen) {
        rows.push(...buildTableRows(node.children, depth + 1, trail, projectId))
      }
    })
    return rows
  }

  function renderIndent(row) {
    const parts = []
    for (let d = 1; d < row.depth; d++) {
      const ancestor = row.trail[d]
      if (ancestor && !ancestor.isLast) {
        parts.push(
          <span key={`ind-${d}`} className="dtable-indent" style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: 10,
                top: -20,
                bottom: -20,
                width: 2,
                background: 'rgba(145,158,171,0.18)',
              }}
            />
          </span>,
        )
      } else {
        parts.push(<span key={`ind-${d}`} className="dtable-indent" />)
      }
    }
    parts.push(
      <span
        key="branch"
        className={`dtable-indent dtable-branch ${row.isLast ? 'dtable-last' : ''}`}
      />,
    )
    return parts
  }

  function renderTableRow(row) {
    const rc = ROLE_CONFIG[row.role]
    const cc = getCompletionColor(row.completion)
    const isCompany = viewMode === 'company'
    const projectsHtml = isCompany
      ? getPersonProjects(row.person.id).map((p) => (
          <span
            key={p.id}
            style={{
              fontSize: '0.6rem',
              fontWeight: 600,
              padding: '2px 6px',
              borderRadius: 4,
              background: p.bg,
              color: p.colorDark,
              whiteSpace: 'nowrap',
            }}
          >
            {p.name}
          </span>
        ))
      : null

    return (
      <tr key={`${row.projectId}-${row.person.id}-${row.depth}`} style={{ cursor: 'pointer' }} onClick={() => setDetailPersonId(row.person.id)}>
        <td>
          <div className="dtable-person">
            {renderIndent(row)}
            {row.hasChildren ? (
              <button
                type="button"
                className={`dtable-toggle ${row.isOpen ? 'open' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleNodeKey(`${row.projectId}/${row.person.id}`)
                }}
                title={row.isOpen ? 'Collapse' : 'Expand'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            ) : (
              <span style={{ width: 18, display: 'inline-block' }} />
            )}
            <div className="dtable-avatar" style={{ background: row.person.gradient }}>
              {row.person.initials}
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>
                {row.person.name}
                {row.hasChildren && !row.isOpen && (
                  <span style={{ fontSize: '0.62rem', color: 'var(--text-disabled)', fontWeight: 500, marginLeft: 6 }}>
                    +{row.childCount}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{row.person.title}</div>
            </div>
          </div>
        </td>
        <td>
          <span className="pm-badge" style={{ background: rc.bg, color: rc.color }}>
            {rc.label}
          </span>
        </td>
        <td>
          <div className="dtable-prog-bar">
            <div className="dtable-prog-fill" style={{ width: `${row.completion}%`, background: cc.color }} />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: cc.color }}>{row.completion}%</span>
        </td>
        <td style={{ whiteSpace: 'nowrap' }}>
          <WorkflowBadge ws={row.ws} /> <AlertIcons mt={row.mt} alerts={row.alerts} />
        </td>
        <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {isCompany ? (
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>{projectsHtml}</div>
          ) : (
            row.person.dept
          )}
        </td>
        <td>
          <button
            type="button"
            className="vcard-kpi-btn"
            onClick={(e) => {
              e.stopPropagation()
              navigateToReview(row.person.id)
            }}
          >
            Open KPI{' '}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </button>
        </td>
      </tr>
    )
  }

  const dTableCompany = () => {
    const tree = filterCompanyTree(buildCompany(), activeDeptFilters, searchQuery)
    const rows = buildTableRows(tree, 0, [], '_company')
    if (rows.length === 0) {
      return (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z" />
          </svg>
          <div className="empty-state-text">No people found</div>
        </div>
      )
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="dtable-wrapper" style={{ borderLeft: '4px solid var(--primary)' }}>
          <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--divider)' }}>
            <div className="project-icon-box" style={{ background: 'var(--primary-bg)', width: 34, height: 34, borderRadius: 10 }}>
              <svg fill="var(--primary)" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}>
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>Company Hierarchy</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Complete organizational reporting structure</div>
            </div>
            <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{people.length} members</span>
          </div>
          <table className="dtable">
            <thead>
              <tr>
                <th>Member</th>
                <th>Level</th>
                <th>Completion</th>
                <th>Status</th>
                <th>Projects</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>{rows.map((row) => renderTableRow(row))}</tbody>
          </table>
        </div>
      </div>
    )
  }

  const dTableProjects = () => {
    const filtered = projects.filter(matchesProject)
    if (filtered.length === 0) {
      return (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z" />
          </svg>
          <div className="empty-state-text">No projects found</div>
        </div>
      )
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {filtered.map((project) => {
          const tree = buildProject(project.id)
          const rows = buildTableRows(tree, 0, [], project.id)
          return (
            <div key={project.id} className="dtable-wrapper" style={{ borderLeft: `4px solid ${project.color}` }}>
              <div style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--divider)' }}>
                <div className="project-icon-box" style={{ background: project.bg, width: 34, height: 34, borderRadius: 10 }}>
                  <svg fill={project.color} viewBox="0 0 24 24" style={{ width: 16, height: 16 }} dangerouslySetInnerHTML={{ __html: project.icon }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{project.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{project.desc}</div>
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{rows.length} members</span>
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    color: project.statusColor,
                    padding: '2px 8px',
                    borderRadius: 4,
                    background: `${project.statusColor}14`,
                  }}
                >
                  {project.status}
                </span>
              </div>
              <table className="dtable">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Level</th>
                    <th>Completion</th>
                    <th>Status</th>
                    <th>Department</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>{rows.map((row) => renderTableRow(row))}</tbody>
              </table>
            </div>
          )
        })}
      </div>
    )
  }

  const crossProject = people.filter((p) => getPersonProjects(p.id).length > 1).length
  const signedOff = assignments.filter((a) => a.ws === 'signed_off').length
  const pending = assignments.filter((a) => a.ws === 'submitted').length
  const alertCount = assignments.filter((a) => a.alerts || !a.mt).length

  const detailPerson = detailPersonId ? peopleMap.get(detailPersonId) : null

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (fullscreen) closeFullscreen()
        else setDetailPersonId(null)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [fullscreen])

  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest('.theme-switcher')) setThemeDropdownOpen(false)
      if (!e.target.closest('.filter-row')) setFilterDropdownOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  useEffect(() => {
    localStorage.setItem('hierarchy-theme', theme)
  }, [theme])

  useEffect(() => {
    if (detailPersonId || fullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [detailPersonId, fullscreen])

  const projectTeammates =
    detailPerson &&
    getPersonProjects(detailPerson.id).map((proj) => {
      const teammates = getProjectMembers(proj.id).filter((m) => m.id !== detailPerson.id)
      const assignment = assignments.find((a) => a.personId === detailPerson.id && a.projectId === proj.id)
      return { ...proj, teammates, ws: assignment?.ws, mt: assignment?.mt, alerts: assignment?.alerts }
    })

  return (
    <div className="hierarchy-root" data-theme={theme}>
      <main className="main">
        <div className="page-header">
          <div className="page-header-left">
            <h1 className="page-title">{pageTitle}</h1>
            <p className="page-subtitle">{pageSubtitle}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="theme-switcher">
              <button
                type="button"
                className="theme-btn"
                onClick={() => {
                  setThemeDropdownOpen((o) => !o)
                  setFilterDropdownOpen(false)
                }}
                title="Change theme"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              </button>
              <div className={`theme-dropdown ${themeDropdownOpen ? 'open' : ''}`} id="themeDropdown">
                {['default', 'dark', 'compact', 'colorful'].map((name) => (
                  <div
                    key={name}
                    className={`theme-option ${theme === name ? 'active' : ''}`}
                    onClick={() => {
                      setTheme(name)
                      setThemeDropdownOpen(false)
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <span
                      className="theme-swatch"
                      style={
                        name === 'default'
                          ? { background: 'linear-gradient(135deg,#F4F6F8,#FFFFFF)', border: '1px solid #ddd' }
                          : name === 'dark'
                            ? { background: 'linear-gradient(135deg,#161C24,#212B36)' }
                            : name === 'compact'
                              ? { background: 'linear-gradient(135deg,#F4F6F8,#E8ECF0)', border: '1px solid #ccc' }
                              : { background: 'linear-gradient(135deg,#E8F0FE,#FFF0F3,#F0FFEF)' }
                      }
                    />
                    {name.charAt(0).toUpperCase() + name.slice(1)}
                  </div>
                ))}
              </div>
            </div>
            <div className="search-bar" id="searchBar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                id="searchInput"
                placeholder="Search people or projects..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="stats-row" id="statsRow">
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--primary-bg)' }}>
              <svg fill="var(--primary)" viewBox="0 0 24 24">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{people.length}</div>
              <div className="stat-label">Total People</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--purple-bg)' }}>
              <svg fill="var(--purple)" viewBox="0 0 24 24">
                <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{projects.length}</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--green-bg)' }}>
              <svg fill="var(--green)" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{signedOff}</div>
              <div className="stat-label">Signed Off</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--orange-bg)' }}>
              <svg fill="var(--orange)" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{pending}</div>
              <div className="stat-label">Pending Review</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--red-bg)' }}>
              <svg fill="var(--red)" viewBox="0 0 24 24">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{alertCount}</div>
              <div className="stat-label">Alerts</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-box" style={{ background: 'var(--cyan-bg)' }}>
              <svg fill="var(--cyan)" viewBox="0 0 24 24">
                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2z" />
              </svg>
            </div>
            <div>
              <div className="stat-value">{crossProject}</div>
              <div className="stat-label">Cross-Project</div>
            </div>
          </div>
        </div>

        <div className="tabs-row">
          <div className="view-toggle" id="viewToggle">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'company' ? 'active' : ''}`}
              data-mode="company"
              onClick={() => switchViewMode('company')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
              </svg>
              {rmLabel}
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'projects' ? 'active' : ''}`}
              data-mode="projects"
              onClick={() => switchViewMode('projects')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z" />
              </svg>
              {pmLabel}
            </button>
          </div>
          <div className="tabs">
            <button
              type="button"
              className={`tab-btn ${currentTab === 'orgchart' ? 'active' : ''}`}
              onClick={() => setCurrentTab('orgchart')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z" />
              </svg>
              Tree
            </button>
            <button
              type="button"
              className={`tab-btn ${currentTab === 'directory' ? 'active' : ''}`}
              onClick={() => setCurrentTab('directory')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
              </svg>
              Directory
            </button>
            <button type="button" className={`tab-btn ${currentTab === 'dtable' ? 'active' : ''}`} onClick={() => setCurrentTab('dtable')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3v18h18V3H3zm8 16H5v-6h6v6zm0-8H5V5h6v6zm8 8h-6v-6h6v6zm0-8h-6V5h6v6z" />
              </svg>
              Table
            </button>
          </div>

          <FilterRow
            viewMode={viewMode}
            people={people}
            departments={departments}
            projects={projects}
            assignments={assignments}
            activeDeptFilters={activeDeptFilters}
            activeProjectFilters={activeProjectFilters}
            filterDropdownOpen={filterDropdownOpen}
            setFilterDropdownOpen={setFilterDropdownOpen}
            setThemeDropdownOpen={setThemeDropdownOpen}
            setActiveDeptFilters={setActiveDeptFilters}
            setActiveProjectFilters={setActiveProjectFilters}
          />

          <button type="button" className={`expand-all-btn ${allExpanded ? 'expanded' : ''}`} id="expandAllBtn" onClick={toggleExpandAll} title="Expand or collapse all nodes">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 20l5-5 5 5" />
              <path d="M7 4l5 5 5-5" />
            </svg>
            <span id="expandAllLabel">{allExpanded ? 'Collapse All' : 'Expand All'}</span>
          </button>
        </div>

        <div id="tab-orgchart" className={`tab-panel ${currentTab === 'orgchart' ? 'active' : ''}`}>
          {currentTab === 'orgchart' && (viewMode === 'company' ? orgChartCompany() : orgChartProjects())}
        </div>
        <div id="tab-directory" className={`tab-panel ${currentTab === 'directory' ? 'active' : ''}`}>
          {currentTab === 'directory' && (viewMode === 'company' ? directoryCompany() : directoryProjects())}
        </div>
        <div id="tab-dtable" className={`tab-panel ${currentTab === 'dtable' ? 'active' : ''}`}>
          {currentTab === 'dtable' && (viewMode === 'company' ? dTableCompany() : dTableProjects())}
        </div>
      </main>

      <div className={`tree-fullscreen-overlay ${fullscreen ? 'open' : ''}`} id="treeFullscreen">
        {fullscreen && (
          <>
            <div className="tree-fullscreen-header">
              <div className="project-icon-box" id="fsIcon" style={{ width: 32, height: 32, borderRadius: 8, background: fullscreen.iconBg }}>
                {fullscreen.icon}
              </div>
              <div>
                <div className="page-title" id="fsTitle">
                  {fullscreen.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} id="fsSub">
                  {fullscreen.subtitle}
                </div>
              </div>
              <button type="button" className="fullscreen-close-btn" onClick={closeFullscreen} title="Exit fullscreen (Esc)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="tree-fullscreen-body" id="fsBody">
              <div className="otree">
                <ul>{fullscreen.tree.map((root) => renderTreeNode(root, fullscreen.projectIdForTree))}</ul>
              </div>
            </div>
          </>
        )}
      </div>

      <div
        className={`detail-overlay ${detailPersonId ? 'open' : ''}`}
        id="detailOverlay"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDetailPersonId(null)
        }}
      >
        <div className="detail-panel" id="detailPanel">
          {detailPerson && projectTeammates && (
            <>
              <div className="detail-header">
                <button type="button" className="detail-close" onClick={() => setDetailPersonId(null)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
                <div className="detail-avatar" style={{ background: detailPerson.gradient }}>
                  {detailPerson.initials}
                </div>
                <div className="detail-name">{detailPerson.name}</div>
                <div className="detail-title-text">{detailPerson.title}</div>
                <div className="detail-dept">{detailPerson.dept}</div>
              </div>
              <div className="detail-section">
                <div className="detail-section-title">Overview</div>
                <div className="detail-info-grid">
                  <div className="detail-info-item">
                    <div className="detail-info-label">Total Projects</div>
                    <div className="detail-info-value">{projectTeammates.length}</div>
                  </div>
                  {['l1', 'l2', 'l3', 'l4'].map((role) => {
                    const count = projectTeammates.filter((p) => p.role === role).length
                    if (count === 0) return null
                    return (
                      <div key={role} className="detail-info-item">
                        <div className="detail-info-label">{ROLE_CONFIG[role].label} In</div>
                        <div className="detail-info-value">
                          {count} project{count !== 1 ? 's' : ''}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="detail-section" style={{ paddingTop: 0 }}>
                <div className="detail-section-title">Project Assignments</div>
                <div className="detail-project-list">
                  {[...projectTeammates]
                    .sort((a, b) => ROLE_CONFIG[a.role].sort - ROLE_CONFIG[b.role].sort)
                    .map((p) => (
                      <div key={p.id} className="detail-project-item" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span className="detail-project-dot" style={{ background: p.color }} />
                          <div style={{ flex: 1 }}>
                            <div className="detail-project-name">{p.name}</div>
                            <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 1 }}>{p.status}</div>
                          </div>
                          <WorkflowBadge ws={p.ws} />
                          <AlertIcons mt={p.mt} alerts={p.alerts} />
                          <span className="detail-project-role" style={{ background: ROLE_CONFIG[p.role].bg, color: ROLE_CONFIG[p.role].color }}>
                            {ROLE_CONFIG[p.role].label}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 8, marginLeft: 24, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.62rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill={p.mt ? 'var(--green)' : 'var(--orange)'}>
                              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                            </svg>
                            Meeting: {p.mt ? 'Scheduled' : 'Not scheduled'}
                          </span>
                          <span style={{ fontSize: '0.62rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill={p.completion >= 80 ? 'var(--green)' : p.completion >= 50 ? 'var(--orange)' : 'var(--red)'}>
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                            {p.completion}% complete
                          </span>
                        </div>
                        {p.teammates.length > 0 && (
                          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginLeft: 24 }}>
                            {p.teammates.slice(0, 6).map((t) => (
                              <div
                                key={t.id}
                                title={`${t.name} (${ROLE_CONFIG[t.role].label})`}
                                style={{
                                  width: 26,
                                  height: 26,
                                  borderRadius: '50%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.55rem',
                                  fontWeight: 700,
                                  color: '#fff',
                                  background: t.gradient,
                                  cursor: 'pointer',
                                  border: '2px solid var(--paper)',
                                }}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setDetailPersonId(t.id)
                                }}
                                role="presentation"
                              >
                                {t.initials}
                              </div>
                            ))}
                            {p.teammates.length > 6 && (
                              <div
                                style={{
                                  width: 26,
                                  height: 26,
                                  borderRadius: '50%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.55rem',
                                  fontWeight: 600,
                                  color: 'var(--text-secondary)',
                                  background: 'rgba(145,158,171,0.15)',
                                }}
                              >
                                +{p.teammates.length - 6}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
              {/* CTA Buttons */}
              <div className="detail-section" style={{ paddingTop: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => { setDetailPersonId(null); navigate(`${basePath}/employee/user-${detailPerson.id}/review`) }}
                  style={{ width: '100%', padding: '10px 16px', borderRadius: 'var(--radius-sm)', background: 'var(--primary)', color: '#fff', border: 'none', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                  Open KPI Review
                </button>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    style={{ flex: 1, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--orange-bg)', color: 'var(--orange-dark)', border: '1px solid rgba(255,171,0,0.2)', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
                    Send Reminder
                  </button>
                  <button
                    type="button"
                    style={{ flex: 1, padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: 'var(--primary-bg)', color: 'var(--primary)', border: '1px solid rgba(32,101,209,0.2)', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" /></svg>
                    Schedule Meeting
                  </button>
                </div>
              </div>
              <div style={{ height: 24 }} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function FilterRow({
  viewMode,
  people,
  departments,
  projects,
  assignments,
  activeDeptFilters,
  activeProjectFilters,
  filterDropdownOpen,
  setFilterDropdownOpen,
  setThemeDropdownOpen,
  setActiveDeptFilters,
  setActiveProjectFilters,
}) {
  const isCompany = viewMode === 'company'
  const count = isCompany ? activeDeptFilters.size : activeProjectFilters.size

  return (
    <div className="filter-row" id="filterRow">
      {isCompany ? (
        <>
          <button
            type="button"
            className={`filter-dropdown-btn ${count > 0 ? 'has-selection' : ''} ${filterDropdownOpen ? 'open' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setThemeDropdownOpen(false)
              setFilterDropdownOpen((o) => !o)
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
            </svg>
            Departments
            {count > 0 && <span className="filter-count-badge">{count}</span>}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
            </svg>
          </button>
          <div className={`filter-dropdown-menu ${filterDropdownOpen ? 'open' : ''}`} id="filterDropdownMenu">
            <div className="filter-dd-header">
              <span>{count > 0 ? `${count} selected` : 'Select departments'}</span>
              {count > 0 ? (
                <button type="button" onClick={(e) => { e.stopPropagation(); setActiveDeptFilters(new Set()) }}>
                  Clear all
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveDeptFilters(new Set(departments))
                  }}
                >
                  Select all
                </button>
              )}
            </div>
            {departments.map((dept) => {
              const memberCount = people.filter((p) => p.dept === dept).length
              return (
                <div
                  key={dept}
                  className={`filter-dd-item ${activeDeptFilters.has(dept) ? 'selected' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveDeptFilters((prev) => {
                      const n = new Set(prev)
                      if (n.has(dept)) n.delete(dept)
                      else n.add(dept)
                      return n
                    })
                  }}
                >
                  <div className="filter-dd-check">
                    {activeDeptFilters.has(dept) && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    )}
                  </div>
                  <span style={{ flex: 1 }}>{dept}</span>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-disabled)' }}>{memberCount}</span>
                </div>
              )
            })}
          </div>
          {count > 0 && (
            <div className="filter-selected-tags">
              {departments
                .filter((d) => activeDeptFilters.has(d))
                .map((d) => (
                  <span key={d} className="filter-tag">
                    {d}
                    <button
                      type="button"
                      className="filter-tag-remove"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveDeptFilters((prev) => {
                          const n = new Set(prev)
                          n.delete(d)
                          return n
                        })
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                      </svg>
                    </button>
                  </span>
                ))}
            </div>
          )}
        </>
      ) : (
        <>
          <button
            type="button"
            className={`filter-dropdown-btn ${count > 0 ? 'has-selection' : ''} ${filterDropdownOpen ? 'open' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setThemeDropdownOpen(false)
              setFilterDropdownOpen((o) => !o)
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
            </svg>
            Projects
            {count > 0 && <span className="filter-count-badge">{count}</span>}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
            </svg>
          </button>
          <div className={`filter-dropdown-menu ${filterDropdownOpen ? 'open' : ''}`} id="filterDropdownMenu">
            <div className="filter-dd-header">
              <span>{count > 0 ? `${count} selected` : 'Select projects'}</span>
              {count > 0 ? (
                <button type="button" onClick={(e) => { e.stopPropagation(); setActiveProjectFilters(new Set()) }}>
                  Clear all
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveProjectFilters(new Set(projects.map((p) => p.id)))
                  }}
                >
                  Select all
                </button>
              )}
            </div>
            {projects.map((p) => (
              <div
                key={p.id}
                className={`filter-dd-item ${activeProjectFilters.has(p.id) ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveProjectFilters((prev) => {
                    const n = new Set(prev)
                    if (n.has(p.id)) n.delete(p.id)
                    else n.add(p.id)
                    return n
                  })
                }}
              >
                <div className="filter-dd-check">
                  {activeProjectFilters.has(p.id) && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  )}
                </div>
                <span className="filter-dd-dot" style={{ background: p.color }} />
                <span style={{ flex: 1 }}>{p.name}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-disabled)' }}>
                  {assignments.filter((a) => a.projectId === p.id).length} members
                </span>
              </div>
            ))}
          </div>
          {count > 0 && (
            <div className="filter-selected-tags">
              {projects
                .filter((p) => activeProjectFilters.has(p.id))
                .map((p) => (
                  <span key={p.id} className="filter-tag">
                    <span className="fdot" style={{ background: p.color, width: 8, height: 8 }} />
                    {p.name}
                    <button
                      type="button"
                      className="filter-tag-remove"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveProjectFilters((prev) => {
                          const n = new Set(prev)
                          n.delete(p.id)
                          return n
                        })
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                      </svg>
                    </button>
                  </span>
                ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
