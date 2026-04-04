// ═══════════════════════════════════════════════════════
// DEPARTMENTS
// ═══════════════════════════════════════════════════════

export const DEPARTMENTS = [
  { id: 'dept-perf-office', name: 'Performance Office' },
  { id: 'dept-engineering', name: 'Engineering' },
  { id: 'dept-platform', name: 'Platform Engineering' },
  { id: 'dept-ai-data', name: 'AI & Data' },
  { id: 'dept-product', name: 'Product' },
  { id: 'dept-design', name: 'Product Design' },
  { id: 'dept-mobile', name: 'Mobile' },
  { id: 'dept-infra', name: 'Infrastructure' },
  { id: 'dept-delivery', name: 'Delivery' },
  { id: 'dept-qa', name: 'Quality Assurance' },
]

// ═══════════════════════════════════════════════════════
// USERS (23 people — matches hierarchy page)
// ═══════════════════════════════════════════════════════

export const USERS = [
  // Admin
  { id: 'user-asha', name: 'Asha Mehta', role: 'admin', title: 'People Operations Admin',
    departmentId: 'dept-perf-office', managerId: null,
    avatarUrl: 'https://ui-avatars.com/api/?name=Asha+Mehta&background=FF5630&color=fff' },

  // Level 2 — report to Asha
  { id: 'user-shivani', name: 'Shivani Sharma', role: 'employee', title: 'Engineering Manager',
    departmentId: 'dept-engineering', managerId: 'user-asha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Shivani+Sharma&background=2065D1&color=fff' },
  { id: 'user-priya', name: 'Priya Desai', role: 'employee', title: 'Product Manager',
    departmentId: 'dept-product', managerId: 'user-asha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Priya+Desai&background=FF4081&color=fff' },
  { id: 'user-sneha', name: 'Sneha Gupta', role: 'employee', title: 'DevOps Engineer',
    departmentId: 'dept-infra', managerId: 'user-asha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sneha+Gupta&background=36B37E&color=fff' },
  { id: 'user-tanvi', name: 'Tanvi Kapoor', role: 'employee', title: 'Scrum Master',
    departmentId: 'dept-delivery', managerId: 'user-asha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Tanvi+Kapoor&background=FFA726&color=fff' },

  // Level 3 — report to Shivani
  { id: 'user-rohan', name: 'Rohan Soni', role: 'employee', title: 'Tech Lead',
    departmentId: 'dept-platform', managerId: 'user-shivani',
    avatarUrl: 'https://ui-avatars.com/api/?name=Rohan+Soni&background=8E33FF&color=fff' },
  { id: 'user-vikram', name: 'Vikram Joshi', role: 'employee', title: 'Senior Developer',
    departmentId: 'dept-ai-data', managerId: 'user-shivani',
    avatarUrl: 'https://ui-avatars.com/api/?name=Vikram+Joshi&background=00B8D9&color=fff' },
  { id: 'user-sanjay', name: 'Sanjay Verma', role: 'employee', title: 'Senior Developer',
    departmentId: 'dept-engineering', managerId: 'user-shivani',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sanjay+Verma&background=5C6BC0&color=fff' },
  { id: 'user-suresh', name: 'Suresh Pillai', role: 'employee', title: 'System Architect',
    departmentId: 'dept-engineering', managerId: 'user-shivani',
    avatarUrl: 'https://ui-avatars.com/api/?name=Suresh+Pillai&background=29B6F6&color=fff' },

  // Level 3 — report to Priya
  { id: 'user-meera', name: 'Meera Iyer', role: 'employee', title: 'UI/UX Designer',
    departmentId: 'dept-design', managerId: 'user-priya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Meera+Iyer&background=E040FB&color=fff' },
  { id: 'user-ananya', name: 'Ananya Reddy', role: 'employee', title: 'Business Analyst',
    departmentId: 'dept-product', managerId: 'user-priya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Ananya+Reddy&background=EC407A&color=fff' },
  { id: 'user-divya', name: 'Divya Jain', role: 'employee', title: 'Content Strategist',
    departmentId: 'dept-product', managerId: 'user-priya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Divya+Jain&background=EF5350&color=fff' },
  { id: 'user-amit', name: 'Amit Tiwari', role: 'employee', title: 'Mobile Developer',
    departmentId: 'dept-mobile', managerId: 'user-priya',
    avatarUrl: 'https://ui-avatars.com/api/?name=Amit+Tiwari&background=448AFF&color=fff' },

  // Level 3 — report to Sneha
  { id: 'user-rahul', name: 'Rahul Kumar', role: 'employee', title: 'Cloud Engineer',
    departmentId: 'dept-infra', managerId: 'user-sneha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Rahul+Kumar&background=42A5F5&color=fff' },
  { id: 'user-manish', name: 'Manish Bhatt', role: 'employee', title: 'Security Engineer',
    departmentId: 'dept-infra', managerId: 'user-sneha',
    avatarUrl: 'https://ui-avatars.com/api/?name=Manish+Bhatt&background=78909C&color=fff' },

  // Level 3 — report to Tanvi
  { id: 'user-rashi', name: 'Rashi Shah', role: 'employee', title: 'QA Analyst',
    departmentId: 'dept-qa', managerId: 'user-tanvi',
    avatarUrl: 'https://ui-avatars.com/api/?name=Rashi+Shah&background=26A69A&color=fff' },

  // Level 4 — report to Rohan
  { id: 'user-nidhi', name: 'Nidhi Patel', role: 'employee', title: 'Frontend Engineer',
    departmentId: 'dept-platform', managerId: 'user-rohan',
    avatarUrl: 'https://ui-avatars.com/api/?name=Nidhi+Patel&background=6554C0&color=fff' },
  { id: 'user-karan', name: 'Karan Mehta', role: 'employee', title: 'Backend Engineer',
    departmentId: 'dept-platform', managerId: 'user-rohan',
    avatarUrl: 'https://ui-avatars.com/api/?name=Karan+Mehta&background=FFAB00&color=fff' },
  { id: 'user-arjun', name: 'Arjun Singh', role: 'employee', title: 'Full Stack Developer',
    departmentId: 'dept-platform', managerId: 'user-rohan',
    avatarUrl: 'https://ui-avatars.com/api/?name=Arjun+Singh&background=66BB6A&color=fff' },
  { id: 'user-kavita', name: 'Kavita Saxena', role: 'employee', title: 'Performance Engineer',
    departmentId: 'dept-platform', managerId: 'user-rohan',
    avatarUrl: 'https://ui-avatars.com/api/?name=Kavita+Saxena&background=7E57C2&color=fff' },

  // Level 4 — report to Vikram
  { id: 'user-jigar', name: 'Jigar Kachhia', role: 'employee', title: 'ML Engineer',
    departmentId: 'dept-ai-data', managerId: 'user-vikram',
    avatarUrl: 'https://ui-avatars.com/api/?name=Jigar+Kachhia&background=FF6C40&color=fff' },
  { id: 'user-deepak', name: 'Deepak Rao', role: 'employee', title: 'Data Engineer',
    departmentId: 'dept-ai-data', managerId: 'user-vikram',
    avatarUrl: 'https://ui-avatars.com/api/?name=Deepak+Rao&background=00A76F&color=fff' },
  { id: 'user-pooja', name: 'Pooja Nair', role: 'employee', title: 'Data Scientist',
    departmentId: 'dept-ai-data', managerId: 'user-vikram',
    avatarUrl: 'https://ui-avatars.com/api/?name=Pooja+Nair&background=AB47BC&color=fff' },
]

// ═══════════════════════════════════════════════════════
// PROJECTS
// ═══════════════════════════════════════════════════════

export const PROJECTS = [
  { id: 'perf-hub', name: 'Performance Hub', color: '#8E33FF', colorDark: '#5119B7', bg: 'rgba(142,51,255,0.08)',
    icon: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>',
    desc: 'KPI review platform for annual objectives and monthly member reviews.', status: 'Active', statusColor: '#00A76F' },
  { id: 'ai-platform', name: 'AI Integration', color: '#00B8D9', colorDark: '#006C9C', bg: 'rgba(0,184,217,0.08)',
    icon: '<path d="M21 10.12h-6.78l2.74-2.82c-2.73-2.7-7.15-2.8-9.88-.1-2.73 2.71-2.73 7.08 0 9.79s7.15 2.71 9.88 0C18.32 15.65 19 14.08 19 12.1h2c0 1.98-.88 4.55-2.64 6.29-3.51 3.48-9.21 3.48-12.72 0-3.5-3.47-3.5-9.11 0-12.58 3.51-3.47 9.14-3.49 12.65-.06L21 3v7.12z"/>',
    desc: 'AI-powered comment suggestions, rating recommendations, and summaries.', status: 'Active', statusColor: '#00A76F' },
  { id: 'qa-suite', name: 'QA Automation', color: '#00A76F', colorDark: '#007867', bg: 'rgba(0,167,111,0.08)',
    icon: '<path d="M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 3 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18L12 21l3.4 1.46 1.89-3.18 3.61-.82-.34-3.68L23 12zm-12.91 4.72l-3.8-3.8 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.34z"/>',
    desc: 'AI-assisted test generation and quality reporting dashboards.', status: 'In Progress', statusColor: '#FFAB00' },
  { id: 'analytics', name: 'Analytics Dashboard', color: '#FF6C40', colorDark: '#B71D18', bg: 'rgba(255,108,64,0.08)',
    icon: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>',
    desc: 'Performance trends, heatmaps, and exportable reporting.', status: 'Planning', statusColor: '#2065D1' },
  { id: 'mobile-app', name: 'Mobile App', color: '#FF4081', colorDark: '#C51162', bg: 'rgba(255,64,129,0.08)',
    icon: '<path d="M15.5 1h-8A2.5 2.5 0 005 3.5v17A2.5 2.5 0 007.5 23h8a2.5 2.5 0 002.5-2.5v-17A2.5 2.5 0 0015.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z"/>',
    desc: 'Mobile companion app for on-the-go KPI reviews and approvals.', status: 'Planning', statusColor: '#2065D1' },
]

// ═══════════════════════════════════════════════════════
// PROJECT ASSIGNMENTS (userId → projectId, with PM hierarchy)
// reportsTo = Project Manager within that project (not RM)
// mt = meeting scheduled, alerts = has undefined objectives
// ═══════════════════════════════════════════════════════

export const PROJECT_ASSIGNMENTS = [
  // Performance Hub (8 members)
  { userId: 'user-asha',   projectId: 'perf-hub',    role: 'l1', reportsTo: null,          mt: true,  alerts: false },
  { userId: 'user-rohan',  projectId: 'perf-hub',    role: 'l2', reportsTo: 'user-asha',   mt: true,  alerts: false },
  { userId: 'user-tanvi',  projectId: 'perf-hub',    role: 'l2', reportsTo: 'user-asha',   mt: true,  alerts: false },
  { userId: 'user-nidhi',  projectId: 'perf-hub',    role: 'l3', reportsTo: 'user-rohan',  mt: false, alerts: false },
  { userId: 'user-karan',  projectId: 'perf-hub',    role: 'l3', reportsTo: 'user-rohan',  mt: false, alerts: true  },
  { userId: 'user-arjun',  projectId: 'perf-hub',    role: 'l3', reportsTo: 'user-tanvi',  mt: true,  alerts: false },
  { userId: 'user-meera',  projectId: 'perf-hub',    role: 'l4', reportsTo: 'user-nidhi',  mt: true,  alerts: false },
  { userId: 'user-kavita', projectId: 'perf-hub',    role: 'l4', reportsTo: 'user-karan',  mt: false, alerts: true  },

  // AI Integration (8 members)
  { userId: 'user-shivani', projectId: 'ai-platform', role: 'l1', reportsTo: null,           mt: true,  alerts: false },
  { userId: 'user-vikram',  projectId: 'ai-platform', role: 'l2', reportsTo: 'user-shivani', mt: true,  alerts: false },
  { userId: 'user-pooja',   projectId: 'ai-platform', role: 'l2', reportsTo: 'user-shivani', mt: true,  alerts: false },
  { userId: 'user-jigar',   projectId: 'ai-platform', role: 'l3', reportsTo: 'user-vikram',  mt: true,  alerts: false },
  { userId: 'user-deepak',  projectId: 'ai-platform', role: 'l3', reportsTo: 'user-vikram',  mt: false, alerts: true  },
  { userId: 'user-sanjay',  projectId: 'ai-platform', role: 'l3', reportsTo: 'user-pooja',   mt: true,  alerts: false },
  { userId: 'user-karan',   projectId: 'ai-platform', role: 'l4', reportsTo: 'user-jigar',   mt: false, alerts: false },
  { userId: 'user-ananya',  projectId: 'ai-platform', role: 'l4', reportsTo: 'user-sanjay',  mt: true,  alerts: false },

  // QA Automation (8 members)
  { userId: 'user-rohan',  projectId: 'qa-suite',    role: 'l1', reportsTo: null,           mt: true,  alerts: false },
  { userId: 'user-sneha',  projectId: 'qa-suite',    role: 'l2', reportsTo: 'user-rohan',   mt: true,  alerts: false },
  { userId: 'user-manish', projectId: 'qa-suite',    role: 'l2', reportsTo: 'user-rohan',   mt: false, alerts: false },
  { userId: 'user-rashi',  projectId: 'qa-suite',    role: 'l3', reportsTo: 'user-sneha',   mt: false, alerts: true  },
  { userId: 'user-kavita', projectId: 'qa-suite',    role: 'l3', reportsTo: 'user-sneha',   mt: true,  alerts: false },
  { userId: 'user-arjun',  projectId: 'qa-suite',    role: 'l3', reportsTo: 'user-manish',  mt: false, alerts: true  },
  { userId: 'user-nidhi',  projectId: 'qa-suite',    role: 'l4', reportsTo: 'user-rashi',   mt: false, alerts: false },
  { userId: 'user-divya',  projectId: 'qa-suite',    role: 'l4', reportsTo: 'user-arjun',   mt: false, alerts: true  },

  // Analytics Dashboard (8 members)
  { userId: 'user-priya',   projectId: 'analytics',   role: 'l1', reportsTo: null,            mt: true,  alerts: false },
  { userId: 'user-shivani', projectId: 'analytics',   role: 'l2', reportsTo: 'user-priya',    mt: true,  alerts: false },
  { userId: 'user-suresh',  projectId: 'analytics',   role: 'l2', reportsTo: 'user-priya',    mt: false, alerts: true  },
  { userId: 'user-deepak',  projectId: 'analytics',   role: 'l3', reportsTo: 'user-shivani',  mt: true,  alerts: false },
  { userId: 'user-meera',   projectId: 'analytics',   role: 'l3', reportsTo: 'user-shivani',  mt: false, alerts: true  },
  { userId: 'user-pooja',   projectId: 'analytics',   role: 'l3', reportsTo: 'user-suresh',   mt: true,  alerts: false },
  { userId: 'user-jigar',   projectId: 'analytics',   role: 'l4', reportsTo: 'user-deepak',   mt: true,  alerts: false },
  { userId: 'user-ananya',  projectId: 'analytics',   role: 'l4', reportsTo: 'user-pooja',    mt: false, alerts: false },

  // Mobile App (8 members)
  { userId: 'user-priya',  projectId: 'mobile-app',  role: 'l1', reportsTo: null,           mt: true,  alerts: false },
  { userId: 'user-amit',   projectId: 'mobile-app',  role: 'l2', reportsTo: 'user-priya',   mt: false, alerts: true  },
  { userId: 'user-tanvi',  projectId: 'mobile-app',  role: 'l2', reportsTo: 'user-priya',   mt: true,  alerts: false },
  { userId: 'user-sneha',  projectId: 'mobile-app',  role: 'l3', reportsTo: 'user-amit',    mt: true,  alerts: false },
  { userId: 'user-rahul',  projectId: 'mobile-app',  role: 'l3', reportsTo: 'user-amit',    mt: false, alerts: true  },
  { userId: 'user-divya',  projectId: 'mobile-app',  role: 'l3', reportsTo: 'user-tanvi',   mt: true,  alerts: false },
  { userId: 'user-rashi',  projectId: 'mobile-app',  role: 'l4', reportsTo: 'user-sneha',   mt: false, alerts: true  },
  { userId: 'user-sanjay', projectId: 'mobile-app',  role: 'l4', reportsTo: 'user-rahul',   mt: false, alerts: false },
]

// ═══════════════════════════════════════════════════════
// REVIEW CYCLES
// ═══════════════════════════════════════════════════════

export const REVIEW_CYCLES = [
  { id: 'cycle-q1-2026', label: 'Q1 2026' },
]

export const USER_REVIEW_STATUSES = USERS
  .filter((u) => u.role !== 'admin')
  .map((u) => ({ userId: u.id, cycleId: 'cycle-q1-2026', status: 'draft', employeeSubmittedAt: null, managerSignedOffAt: null }))

// ═══════════════════════════════════════════════════════
// PERSPECTIVES (shared across all departments)
// ═══════════════════════════════════════════════════════

export const PERSPECTIVES = [
  { id: 'persp-1', title: 'Customer & Delivery', weightage: 40, order: 0 },
  { id: 'persp-2', title: 'Growth & Learning', weightage: 35, order: 1 },
  { id: 'persp-3', title: 'Operational Excellence', weightage: 25, order: 2 },
]

// ═══════════════════════════════════════════════════════
// OBJECTIVES (per department)
// ═══════════════════════════════════════════════════════

export const OBJECTIVES = [
  // Engineering
  { id: 'obj-eng-1', departmentId: 'dept-engineering', perspectiveId: 'persp-1', title: 'Deliver Sprint Commitments', description: 'Achieve consistent sprint velocity and on-time delivery', target: '95% on-time', weightage: 50, order: 0 },
  { id: 'obj-eng-2', departmentId: 'dept-engineering', perspectiveId: 'persp-1', title: 'Reduce Production Bugs', description: 'Implement code review and testing standards', target: 'Bugs < 5/sprint', weightage: 50, order: 1 },
  { id: 'obj-eng-3', departmentId: 'dept-engineering', perspectiveId: 'persp-2', title: 'Technical Skill Development', description: 'Certifications and training programs', target: '1+ cert', weightage: 100, order: 0 },
  { id: 'obj-eng-4', departmentId: 'dept-engineering', perspectiveId: 'persp-3', title: 'Improve CI/CD Pipeline', description: 'Reduce build times and increase reliability', target: 'Build < 5min', weightage: 100, order: 0 },

  // Platform Engineering
  { id: 'obj-plat-1', departmentId: 'dept-platform', perspectiveId: 'persp-1', title: 'Platform Reliability', description: 'Achieve 99.9% uptime for core services', target: '99.9% uptime', weightage: 60, order: 0 },
  { id: 'obj-plat-2', departmentId: 'dept-platform', perspectiveId: 'persp-1', title: 'API Performance', description: 'Optimize P95 latency across endpoints', target: 'P95 < 200ms', weightage: 40, order: 1 },
  { id: 'obj-plat-3', departmentId: 'dept-platform', perspectiveId: 'persp-2', title: 'Cloud Architecture Skills', description: 'Complete cloud certifications', target: '1 certification', weightage: 100, order: 0 },
  { id: 'obj-plat-4', departmentId: 'dept-platform', perspectiveId: 'persp-3', title: 'Infrastructure as Code', description: 'Migrate manual deployments to Terraform', target: '100% IaC', weightage: 100, order: 0 },

  // AI & Data
  { id: 'obj-ai-1', departmentId: 'dept-ai-data', perspectiveId: 'persp-1', title: 'ML Model Accuracy', description: 'Improve model accuracy for rating recommendations', target: 'F1 > 0.85', weightage: 60, order: 0 },
  { id: 'obj-ai-2', departmentId: 'dept-ai-data', perspectiveId: 'persp-1', title: 'Data Pipeline Reliability', description: 'Ensure data freshness and quality', target: '< 1hr lag', weightage: 40, order: 1 },
  { id: 'obj-ai-3', departmentId: 'dept-ai-data', perspectiveId: 'persp-2', title: 'Research & Innovation', description: 'Publish findings and explore new techniques', target: '2 papers', weightage: 100, order: 0 },
  { id: 'obj-ai-4', departmentId: 'dept-ai-data', perspectiveId: 'persp-3', title: 'Automate Feature Engineering', description: 'Reduce manual data prep time', target: '-50% manual', weightage: 100, order: 0 },

  // Product
  { id: 'obj-prod-1', departmentId: 'dept-product', perspectiveId: 'persp-1', title: 'User Satisfaction', description: 'Increase NPS through better UX and features', target: 'NPS > 60', weightage: 50, order: 0 },
  { id: 'obj-prod-2', departmentId: 'dept-product', perspectiveId: 'persp-1', title: 'Feature Delivery', description: 'Ship planned Q1 features on schedule', target: '90% shipped', weightage: 50, order: 1 },
  { id: 'obj-prod-3', departmentId: 'dept-product', perspectiveId: 'persp-2', title: 'Market Research', description: 'Conduct competitive analysis and user interviews', target: '8 interviews/mo', weightage: 100, order: 0 },
  { id: 'obj-prod-4', departmentId: 'dept-product', perspectiveId: 'persp-3', title: 'Streamline Handoffs', description: 'Reduce design-to-dev handoff friction', target: '< 1 day', weightage: 100, order: 0 },

  // Product Design
  { id: 'obj-des-1', departmentId: 'dept-design', perspectiveId: 'persp-1', title: 'Design System', description: 'Build unified component library', target: '50 components', weightage: 100, order: 0 },
  { id: 'obj-des-2', departmentId: 'dept-design', perspectiveId: 'persp-2', title: 'Design Skills Growth', description: 'Motion design and prototyping workshops', target: '2 workshops', weightage: 100, order: 0 },
  { id: 'obj-des-3', departmentId: 'dept-design', perspectiveId: 'persp-3', title: 'Usability Testing', description: 'Establish repeatable testing framework', target: 'Framework live', weightage: 100, order: 0 },

  // Mobile
  { id: 'obj-mob-1', departmentId: 'dept-mobile', perspectiveId: 'persp-1', title: 'Mobile App v2', description: 'Ship redesigned mobile app', target: 'Launch by March', weightage: 100, order: 0 },
  { id: 'obj-mob-2', departmentId: 'dept-mobile', perspectiveId: 'persp-2', title: 'React Native Mastery', description: 'Complete RN and TypeScript training', target: '2 courses', weightage: 100, order: 0 },
  { id: 'obj-mob-3', departmentId: 'dept-mobile', perspectiveId: 'persp-3', title: 'App Performance', description: 'Optimize startup time and memory usage', target: '< 2s startup', weightage: 100, order: 0 },

  // Infrastructure
  { id: 'obj-infra-1', departmentId: 'dept-infra', perspectiveId: 'persp-1', title: 'Cloud Cost Optimization', description: 'Reduce cloud spend while maintaining SLAs', target: '-20% cost', weightage: 50, order: 0 },
  { id: 'obj-infra-2', departmentId: 'dept-infra', perspectiveId: 'persp-1', title: 'Security Posture', description: 'Achieve SOC 2 compliance', target: 'SOC 2 certified', weightage: 50, order: 1 },
  { id: 'obj-infra-3', departmentId: 'dept-infra', perspectiveId: 'persp-2', title: 'DevSecOps Training', description: 'Security certifications for the team', target: '1 cert each', weightage: 100, order: 0 },
  { id: 'obj-infra-4', departmentId: 'dept-infra', perspectiveId: 'persp-3', title: 'Disaster Recovery', description: 'Implement and test DR procedures', target: 'RTO < 4hr', weightage: 100, order: 0 },

  // Delivery
  { id: 'obj-del-1', departmentId: 'dept-delivery', perspectiveId: 'persp-1', title: 'Sprint Predictability', description: 'Improve estimation accuracy across teams', target: '±10% variance', weightage: 100, order: 0 },
  { id: 'obj-del-2', departmentId: 'dept-delivery', perspectiveId: 'persp-2', title: 'Agile Coaching', description: 'Run retrospectives and process improvement', target: '2 retros/sprint', weightage: 100, order: 0 },
  { id: 'obj-del-3', departmentId: 'dept-delivery', perspectiveId: 'persp-3', title: 'Workflow Automation', description: 'Automate status reports and Jira workflows', target: '5 automations', weightage: 100, order: 0 },

  // Quality Assurance
  { id: 'obj-qa-1', departmentId: 'dept-qa', perspectiveId: 'persp-1', title: 'Test Coverage', description: 'Increase automated test coverage', target: '> 80% coverage', weightage: 100, order: 0 },
  { id: 'obj-qa-2', departmentId: 'dept-qa', perspectiveId: 'persp-2', title: 'Test Automation Skills', description: 'Learn Playwright and API testing', target: '2 courses', weightage: 100, order: 0 },
  { id: 'obj-qa-3', departmentId: 'dept-qa', perspectiveId: 'persp-3', title: 'Regression Suite', description: 'Build automated regression test suite', target: '200 test cases', weightage: 100, order: 0 },
]

// ═══════════════════════════════════════════════════════
// TASKS (per user, 2 per objective in their department)
// ═══════════════════════════════════════════════════════

function makeTasks() {
  const tasks = []
  const statuses = ['not_started', 'in_progress', 'completed']
  const months = ['01', '02', '03']
  const employees = USERS.filter((u) => u.role !== 'admin')

  for (const user of employees) {
    const deptObjectives = OBJECTIVES.filter((o) => o.departmentId === user.departmentId)
    let idx = 0
    for (const obj of deptObjectives) {
      tasks.push({
        id: `task-${user.id}-${obj.id}-1`, objectiveId: obj.id, userId: user.id,
        title: `${obj.title} - Phase 1`,
        weightage: 50, status: statuses[idx % 3], dueDate: `2026-${months[idx % 3]}-15`, order: 0,
        employeeRating: null, managerRating: null, finalRating: null,
      })
      tasks.push({
        id: `task-${user.id}-${obj.id}-2`, objectiveId: obj.id, userId: user.id,
        title: `${obj.title} - Phase 2`,
        weightage: 50, status: statuses[(idx + 1) % 3], dueDate: `2026-${months[(idx + 1) % 3]}-28`, order: 1,
        employeeRating: null, managerRating: null, finalRating: null,
      })
      idx++
    }
  }
  return tasks
}

export const TASKS = makeTasks()

// ═══════════════════════════════════════════════════════
// COMMENTS
// ═══════════════════════════════════════════════════════

export const COMMENTS = [
  { id: 'c-1', taskId: 'task-user-rohan-obj-plat-1-1', authorId: 'user-rohan', text: 'Set up Datadog monitoring for all platform services. Uptime dashboard is live.', timestamp: '2026-01-15T10:30:00Z' },
  { id: 'c-2', taskId: 'task-user-rohan-obj-plat-1-1', authorId: 'user-shivani', text: 'Great progress. Can you add alerting thresholds for P95 latency too?', timestamp: '2026-01-15T14:15:00Z' },
  { id: 'c-3', taskId: 'task-user-nidhi-obj-plat-2-1', authorId: 'user-nidhi', text: 'Optimized the search endpoint — P95 down from 450ms to 180ms.', timestamp: '2026-02-01T09:00:00Z' },
  { id: 'c-4', taskId: 'task-user-nidhi-obj-plat-2-1', authorId: 'user-rohan', text: 'Excellent! Let\'s apply the same pattern to the reporting endpoints.', timestamp: '2026-02-01T11:30:00Z' },
  { id: 'c-5', taskId: 'task-user-jigar-obj-ai-1-1', authorId: 'user-jigar', text: 'F1 score is at 0.82 with the new model. Need more training data for edge cases.', timestamp: '2026-02-05T09:30:00Z' },
  { id: 'c-6', taskId: 'task-user-jigar-obj-ai-1-1', authorId: 'user-vikram', text: 'I can help with data augmentation. Let\'s pair on this Thursday.', timestamp: '2026-02-05T14:00:00Z' },
  { id: 'c-7', taskId: 'task-user-amit-obj-mob-1-1', authorId: 'user-amit', text: 'Working on the notification module. Need design specs from Meera.', timestamp: '2026-02-10T10:00:00Z' },
  { id: 'c-8', taskId: 'task-user-amit-obj-mob-1-1', authorId: 'user-priya', text: 'Synced with Meera — specs will be ready by Thursday.', timestamp: '2026-02-10T15:00:00Z' },
]
