export const USERS = [
  {
    id: 'user-admin',
    name: 'Priya Sharma',
    role: 'admin',
    department: 'Human Resources',
    managerId: null,
    avatarUrl: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=6366f1&color=fff',
  },
  {
    id: 'user-manager',
    name: 'Rahul Verma',
    role: 'manager',
    department: 'Engineering',
    managerId: 'user-admin',
    avatarUrl: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=059669&color=fff',
  },
  {
    id: 'user-employee',
    name: 'Ananya Gupta',
    role: 'employee',
    department: 'Engineering',
    managerId: 'user-manager',
    avatarUrl: 'https://ui-avatars.com/api/?name=Ananya+Gupta&background=d97706&color=fff',
  },
]

export const REVIEW_CYCLES = [
  {
    id: 'cycle-q1-2026',
    label: 'Q1 2026',
    status: 'draft',
    employeeSubmittedAt: null,
    managerSignedOffAt: null,
  },
]

export const PERSPECTIVES = [
  { id: 'persp-1', title: 'Customer Perspective', weightage: 40, order: 0 },
  { id: 'persp-2', title: 'Employee Growth', weightage: 35, order: 1 },
  { id: 'persp-3', title: 'Operational Excellence', weightage: 25, order: 2 },
]

export const OBJECTIVES = [
  // --- Employee (Ananya) objectives ---
  {
    id: 'obj-1', userId: 'user-employee', perspectiveId: 'persp-1',
    title: 'Improve Customer Satisfaction',
    description: 'Increase NPS score by 15 points through improved support response times',
    target: 'NPS 75+', weightage: 60, order: 0,
  },
  {
    id: 'obj-2', userId: 'user-employee', perspectiveId: 'persp-1',
    title: 'Reduce Churn Rate',
    description: 'Implement proactive retention program for at-risk accounts',
    target: 'Churn < 3%', weightage: 40, order: 1,
  },
  {
    id: 'obj-3', userId: 'user-employee', perspectiveId: 'persp-2',
    title: 'Complete Technical Certifications',
    description: 'Obtain AWS Solutions Architect and Kubernetes certifications',
    target: '2 certifications', weightage: 50, order: 0,
  },
  {
    id: 'obj-4', userId: 'user-employee', perspectiveId: 'persp-2',
    title: 'Mentor Junior Developers',
    description: 'Lead weekly code review sessions and pair programming',
    target: '4 sessions/month', weightage: 50, order: 1,
  },
  {
    id: 'obj-5', userId: 'user-employee', perspectiveId: 'persp-3',
    title: 'Improve Deployment Pipeline',
    description: 'Reduce deployment time and increase reliability',
    target: 'Deploy time < 10min', weightage: 100, order: 0,
  },
  // --- Manager (Rahul) objectives ---
  {
    id: 'obj-m1', userId: 'user-manager', perspectiveId: 'persp-1',
    title: 'Drive Engineering Team Delivery',
    description: 'Ensure on-time delivery of all Q1 engineering milestones',
    target: '95% on-time', weightage: 50, order: 0,
  },
  {
    id: 'obj-m2', userId: 'user-manager', perspectiveId: 'persp-1',
    title: 'Improve Code Quality Standards',
    description: 'Reduce production bugs by implementing stricter code review processes',
    target: 'Bugs < 5/sprint', weightage: 50, order: 1,
  },
  {
    id: 'obj-m3', userId: 'user-manager', perspectiveId: 'persp-2',
    title: 'Leadership Development',
    description: 'Complete advanced engineering management certification',
    target: '1 certification', weightage: 60, order: 0,
  },
  {
    id: 'obj-m4', userId: 'user-manager', perspectiveId: 'persp-2',
    title: 'Build Team Culture',
    description: 'Organize team retrospectives and knowledge sharing sessions',
    target: '2 sessions/month', weightage: 40, order: 1,
  },
  {
    id: 'obj-m5', userId: 'user-manager', perspectiveId: 'persp-3',
    title: 'Optimize Resource Allocation',
    description: 'Improve team utilization and reduce context switching',
    target: 'Utilization > 85%', weightage: 100, order: 0,
  },
]

export const TASKS = [
  // --- Employee (Ananya) tasks ---
  {
    id: 'task-1', objectiveId: 'obj-1', title: 'Implement live chat support widget',
    weightage: 50, status: 'in_progress', dueDate: '2026-03-15', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-2', objectiveId: 'obj-1', title: 'Create customer feedback survey automation',
    weightage: 50, status: 'not_started', dueDate: '2026-03-20', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-3', objectiveId: 'obj-2', title: 'Build churn prediction dashboard',
    weightage: 60, status: 'not_started', dueDate: '2026-03-25', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-4', objectiveId: 'obj-2', title: 'Set up automated retention emails',
    weightage: 40, status: 'not_started', dueDate: '2026-03-28', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-5', objectiveId: 'obj-3', title: 'Complete AWS Solutions Architect course',
    weightage: 50, status: 'in_progress', dueDate: '2026-02-28', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-6', objectiveId: 'obj-3', title: 'Pass Kubernetes CKA exam',
    weightage: 50, status: 'not_started', dueDate: '2026-03-31', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-7', objectiveId: 'obj-4', title: 'Lead weekly code review sessions',
    weightage: 60, status: 'in_progress', dueDate: '2026-03-31', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-8', objectiveId: 'obj-4', title: 'Pair program with 2 junior devs weekly',
    weightage: 40, status: 'not_started', dueDate: '2026-03-31', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-9', objectiveId: 'obj-5', title: 'Migrate CI/CD to GitHub Actions',
    weightage: 50, status: 'completed', dueDate: '2026-02-15', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-10', objectiveId: 'obj-5', title: 'Add automated rollback on failure',
    weightage: 50, status: 'in_progress', dueDate: '2026-03-10', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  // --- Manager (Rahul) tasks ---
  {
    id: 'task-m1', objectiveId: 'obj-m1', title: 'Set up sprint tracking dashboard',
    weightage: 40, status: 'completed', dueDate: '2026-02-01', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m2', objectiveId: 'obj-m1', title: 'Conduct weekly delivery reviews with stakeholders',
    weightage: 60, status: 'in_progress', dueDate: '2026-03-31', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m3', objectiveId: 'obj-m2', title: 'Implement mandatory PR review policy',
    weightage: 50, status: 'completed', dueDate: '2026-01-31', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m4', objectiveId: 'obj-m2', title: 'Set up automated code quality gates in CI',
    weightage: 50, status: 'in_progress', dueDate: '2026-03-15', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m5', objectiveId: 'obj-m3', title: 'Enroll in Engineering Management Program',
    weightage: 40, status: 'completed', dueDate: '2026-01-15', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m6', objectiveId: 'obj-m3', title: 'Complete 6 out of 8 course modules',
    weightage: 60, status: 'in_progress', dueDate: '2026-03-20', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m7', objectiveId: 'obj-m4', title: 'Run biweekly team retrospectives',
    weightage: 50, status: 'in_progress', dueDate: '2026-03-31', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m8', objectiveId: 'obj-m4', title: 'Organize monthly tech talks',
    weightage: 50, status: 'not_started', dueDate: '2026-03-31', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m9', objectiveId: 'obj-m5', title: 'Audit current team allocation across projects',
    weightage: 50, status: 'completed', dueDate: '2026-02-10', order: 0,
    employeeRating: null, managerRating: null, finalRating: null,
  },
  {
    id: 'task-m10', objectiveId: 'obj-m5', title: 'Implement focus time blocks policy',
    weightage: 50, status: 'in_progress', dueDate: '2026-03-15', order: 1,
    employeeRating: null, managerRating: null, finalRating: null,
  },
]

export const COMMENTS = [
  {
    id: 'comment-1', taskId: 'task-1', authorId: 'user-employee',
    text: 'Started evaluating Intercom and Zendesk for the chat widget. Leaning towards Intercom for better API support.',
    timestamp: '2026-01-15T10:30:00Z',
  },
  {
    id: 'comment-2', taskId: 'task-1', authorId: 'user-manager',
    text: 'Good call. Check if Intercom integrates with our existing Salesforce setup before committing.',
    timestamp: '2026-01-15T14:15:00Z',
  },
  {
    id: 'comment-3', taskId: 'task-5', authorId: 'user-employee',
    text: 'Completed 8 out of 12 modules. On track for the February deadline.',
    timestamp: '2026-02-01T09:00:00Z',
  },
  {
    id: 'comment-4', taskId: 'task-m1', authorId: 'user-manager',
    text: 'Dashboard is live. Using Jira metrics for velocity tracking.',
    timestamp: '2026-02-02T11:00:00Z',
  },
  {
    id: 'comment-5', taskId: 'task-m3', authorId: 'user-manager',
    text: 'PR review policy rolled out. All repos now require at least 1 approval.',
    timestamp: '2026-02-01T16:00:00Z',
  },
]
