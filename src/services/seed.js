export const DEPARTMENTS = [
  { id: 'dept-eng', name: 'Engineering' },
  { id: 'dept-design', name: 'Design' },
  { id: 'dept-hr', name: 'Human Resources' },
]

export const USERS = [
  {
    id: 'user-admin', name: 'Priya Sharma', role: 'admin', title: 'HR Director',
    departmentId: 'dept-hr', managerId: null,
    avatarUrl: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=6366f1&color=fff',
  },
  {
    id: 'user-rahul', name: 'Rahul Verma', role: 'employee', title: 'Engineering Manager',
    departmentId: 'dept-eng', managerId: 'user-admin',
    avatarUrl: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=059669&color=fff',
  },
  {
    id: 'user-sanya', name: 'Sanya Kapoor', role: 'employee', title: 'Design Lead',
    departmentId: 'dept-design', managerId: 'user-admin',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sanya+Kapoor&background=dc2626&color=fff',
  },
  {
    id: 'user-ananya', name: 'Ananya Gupta', role: 'employee', title: 'Senior Developer',
    departmentId: 'dept-eng', managerId: 'user-rahul',
    avatarUrl: 'https://ui-avatars.com/api/?name=Ananya+Gupta&background=d97706&color=fff',
  },
  {
    id: 'user-vikram', name: 'Vikram Singh', role: 'employee', title: 'Backend Developer',
    departmentId: 'dept-eng', managerId: 'user-rahul',
    avatarUrl: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=0891b2&color=fff',
  },
  {
    id: 'user-neha', name: 'Neha Patel', role: 'employee', title: 'Team Lead',
    departmentId: 'dept-eng', managerId: 'user-rahul',
    avatarUrl: 'https://ui-avatars.com/api/?name=Neha+Patel&background=7c3aed&color=fff',
  },
  {
    id: 'user-arjun', name: 'Arjun Mehta', role: 'employee', title: 'Junior Developer',
    departmentId: 'dept-eng', managerId: 'user-neha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Arjun+Mehta&background=ea580c&color=fff',
  },
  {
    id: 'user-kiran', name: 'Kiran Rao', role: 'employee', title: 'UI Designer',
    departmentId: 'dept-design', managerId: 'user-sanya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Kiran+Rao&background=0d9488&color=fff',
  },
  {
    id: 'user-meera', name: 'Meera Joshi', role: 'employee', title: 'UX Researcher',
    departmentId: 'dept-design', managerId: 'user-sanya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Meera+Joshi&background=be185d&color=fff',
  },
]

export const REVIEW_CYCLES = [
  { id: 'cycle-q1-2026', label: 'Q1 2026' },
]

export const USER_REVIEW_STATUSES = USERS
  .filter((u) => u.role !== 'admin')
  .map((u) => ({ userId: u.id, cycleId: 'cycle-q1-2026', status: 'draft', employeeSubmittedAt: null, managerSignedOffAt: null }))

export const PERSPECTIVES = [
  { id: 'persp-1', title: 'Customer Perspective', weightage: 40, order: 0 },
  { id: 'persp-2', title: 'Employee Growth', weightage: 35, order: 1 },
  { id: 'persp-3', title: 'Operational Excellence', weightage: 25, order: 2 },
]

// Objectives are per-department (shared by all employees in that department)
export const OBJECTIVES = [
  // --- Engineering ---
  { id: 'obj-e1', departmentId: 'dept-eng', perspectiveId: 'persp-1', title: 'Improve System Reliability', description: 'Achieve 99.9% uptime across all services', target: '99.9% uptime', weightage: 50, order: 0 },
  { id: 'obj-e2', departmentId: 'dept-eng', perspectiveId: 'persp-1', title: 'Reduce Customer-Facing Bugs', description: 'Decrease production bug count through better testing', target: 'Bugs < 5/sprint', weightage: 50, order: 1 },
  { id: 'obj-e3', departmentId: 'dept-eng', perspectiveId: 'persp-2', title: 'Technical Skill Development', description: 'Complete certifications and training programs', target: '1+ certification', weightage: 100, order: 0 },
  { id: 'obj-e4', departmentId: 'dept-eng', perspectiveId: 'persp-3', title: 'Improve Deployment Pipeline', description: 'Reduce deployment time and increase reliability', target: 'Deploy time < 10min', weightage: 100, order: 0 },

  // --- Design ---
  { id: 'obj-d1', departmentId: 'dept-design', perspectiveId: 'persp-1', title: 'Establish Design System', description: 'Create a unified design system across all products', target: 'Full system live', weightage: 60, order: 0 },
  { id: 'obj-d2', departmentId: 'dept-design', perspectiveId: 'persp-1', title: 'Reduce Design Iteration Cycles', description: 'Streamline design review process', target: '< 2 days turnaround', weightage: 40, order: 1 },
  { id: 'obj-d3', departmentId: 'dept-design', perspectiveId: 'persp-2', title: 'Grow Design Capabilities', description: 'Workshops, portfolio reviews, and new tools', target: '2 workshops/month', weightage: 100, order: 0 },
  { id: 'obj-d4', departmentId: 'dept-design', perspectiveId: 'persp-3', title: 'Improve Handoff Process', description: 'Implement Figma-to-dev handoff automation', target: '0 handoff issues', weightage: 100, order: 0 },

  // --- HR ---
  { id: 'obj-h1', departmentId: 'dept-hr', perspectiveId: 'persp-1', title: 'Improve Employee Satisfaction', description: 'Increase eNPS through better programs', target: 'eNPS > 50', weightage: 100, order: 0 },
  { id: 'obj-h2', departmentId: 'dept-hr', perspectiveId: 'persp-2', title: 'Learning & Development', description: 'Launch company-wide L&D program', target: 'Program live by Q1', weightage: 100, order: 0 },
  { id: 'obj-h3', departmentId: 'dept-hr', perspectiveId: 'persp-3', title: 'Streamline HR Processes', description: 'Automate onboarding and leave management', target: '< 1 day onboarding', weightage: 100, order: 0 },
]

// Tasks are per-user under department objectives
function makeTasks() {
  const tasks = []
  const statuses = ['not_started', 'in_progress', 'completed']
  const months = ['01', '02', '03']
  const employees = USERS.filter((u) => u.role !== 'admin')

  for (const user of employees) {
    const deptObjectives = OBJECTIVES.filter((o) => o.departmentId === user.departmentId)
    let idx = 0
    for (const obj of deptObjectives) {
      const s1 = statuses[idx % 3]
      const s2 = statuses[(idx + 1) % 3]
      tasks.push({
        id: `task-${user.id}-${obj.id}-1`, objectiveId: obj.id, userId: user.id,
        title: `${obj.title} - Phase 1`,
        weightage: 50, status: s1, dueDate: `2026-${months[idx % 3]}-15`, order: 0,
        employeeRating: null, managerRating: null, finalRating: null,
      })
      tasks.push({
        id: `task-${user.id}-${obj.id}-2`, objectiveId: obj.id, userId: user.id,
        title: `${obj.title} - Phase 2`,
        weightage: 50, status: s2, dueDate: `2026-${months[(idx + 1) % 3]}-28`, order: 1,
        employeeRating: null, managerRating: null, finalRating: null,
      })
      idx++
    }
  }
  return tasks
}

export const TASKS = makeTasks()

export const COMMENTS = [
  { id: 'comment-1', taskId: 'task-user-ananya-obj-e1-1', authorId: 'user-ananya', text: 'Started setting up monitoring dashboards for uptime tracking.', timestamp: '2026-01-15T10:30:00Z' },
  { id: 'comment-2', taskId: 'task-user-ananya-obj-e1-1', authorId: 'user-rahul', text: 'Use Datadog for this. We already have a license.', timestamp: '2026-01-15T14:15:00Z' },
  { id: 'comment-3', taskId: 'task-user-arjun-obj-e3-1', authorId: 'user-arjun', text: 'Enrolled in React Native course, starting this week.', timestamp: '2026-02-05T09:30:00Z' },
  { id: 'comment-4', taskId: 'task-user-arjun-obj-e3-1', authorId: 'user-neha', text: 'Great! Let me know if you need any pair programming sessions.', timestamp: '2026-02-05T14:00:00Z' },
]
