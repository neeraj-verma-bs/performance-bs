import { Link } from 'react-router'

const ROLES = [
  {
    name: 'Admin (Priya Sharma)',
    icon: '🛡️',
    color: 'bg-indigo-50 ring-indigo-200 text-indigo-700',
    actions: [
      'Create and manage departments (Engineering, Design, HR)',
      'Define perspectives with weightages (must total 100%)',
      'Add objectives per department under each perspective',
      'Upload Excel files for bulk import (UI only)',
      'Reopen signed-off reviews',
    ],
  },
  {
    name: 'Manager (e.g. Rahul, Sanya, Neha)',
    icon: '👥',
    color: 'bg-emerald-50 ring-emerald-200 text-emerald-700',
    actions: [
      'View own review — rate your own tasks (Self rating 1-5)',
      'Submit self-ratings when all tasks are rated',
      'View direct reports\' reviews via My Team',
      'Rate direct reports\' tasks (Manager rating) after they submit',
      'Set calibrated Final rating (mutual agreement)',
      'Sign off a direct report\'s review',
      'Send reminders and schedule meetings from Team page',
    ],
  },
  {
    name: 'Employee (e.g. Ananya, Vikram, Arjun)',
    icon: '👤',
    color: 'bg-amber-50 ring-amber-200 text-amber-700',
    actions: [
      'View your review dashboard with KPI summary',
      'Rate your own tasks (Self rating 1-5)',
      'Add comments on tasks to discuss with your manager',
      'Submit self-ratings to move to "In Review"',
      'View all ratings after sign-off',
      'Export PDF of signed-off review',
    ],
  },
]

const WORKFLOW = [
  { step: '1', label: 'Draft', desc: 'Employee rates their own tasks (Self rating). Manager cannot see ratings yet.', color: 'bg-amber-500' },
  { step: '2', label: 'Submit', desc: 'Employee clicks "Submit Self-Ratings". All tasks must have a self-rating. Ratings lock.', color: 'bg-blue-500' },
  { step: '3', label: 'In Review', desc: 'Manager can now see self-ratings, add Manager ratings, and set Final (calibrated) ratings.', color: 'bg-violet-500' },
  { step: '4', label: 'Sign Off', desc: 'Manager clicks "Sign Off". All tasks must have manager ratings. Everything locks.', color: 'bg-emerald-500' },
  { step: '5', label: 'Signed Off', desc: 'All 3 ratings visible to both parties. PDF export available. Admin can reopen if needed.', color: 'bg-emerald-700' },
]

const VERSIONS = [
  { id: 'v1', name: 'Warm Orange', desc: 'Dark sidebar, card-based KPIs, progress rings, color theme picker in navbar', gradient: 'from-orange-400 to-amber-500' },
  { id: 'v2', name: 'Editorial Dashboard', desc: 'Horizontal top nav, Instrument Serif headings, bento KPI grid, editorial feel', gradient: 'from-teal-500 to-emerald-500' },
  { id: 'v3', name: 'Glassmorphism Minimal', desc: 'Floating glass sidebar, Outfit font, table-style tasks, mesh gradient background', gradient: 'from-indigo-500 to-violet-500' },
  { id: 'v4', name: 'Fresh Green Dashboard', desc: 'Split-panel with profile sidebar, Recharts donut/bar charts, accordion objectives, Sora font', gradient: 'from-emerald-600 to-green-500' },
]

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-50" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-gray-500 shadow-sm ring-1 ring-gray-100 transition hover:ring-gray-300 mb-6">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
            Back to versions
          </Link>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 text-xl font-bold text-white shadow-lg shadow-orange-200">
            B
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">How to Use This Simulator</h1>
          <p className="mt-2 text-sm text-gray-400 max-w-lg mx-auto">
            BigStep Performance Tracker is a UI demo with 4 visual versions. All share the same data — changes in one version appear in all others.
          </p>
        </div>

        {/* Quick Start */}
        <div className="mb-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Start</h2>
          <ol className="space-y-3">
            {[
              'Pick a UI version from the home page (V1–V4)',
              'Select a user on the login screen — try different roles to see different views',
              'As an Employee: rate your tasks, add comments, then submit self-ratings',
              'Switch to the Manager of that employee and sign off their review',
              'Log in as Admin to manage departments, perspectives, and objectives',
            ].map((text, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">{i + 1}</span>
                <span className="text-sm text-gray-600">{text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Hierarchy */}
        <div className="mb-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Organization Hierarchy</h2>
          <div className="text-sm text-gray-600 font-mono leading-relaxed bg-gray-50 rounded-xl p-4">
            <div>Priya Sharma <span className="text-indigo-500 font-sans text-xs font-semibold">(Admin · HR)</span></div>
            <div className="ml-4">├── Rahul Verma <span className="text-emerald-600 font-sans text-xs font-semibold">(Eng Manager)</span></div>
            <div className="ml-8">├── Ananya Gupta <span className="text-gray-400 font-sans text-xs">(Senior Dev)</span></div>
            <div className="ml-8">├── Vikram Singh <span className="text-gray-400 font-sans text-xs">(Backend Dev)</span></div>
            <div className="ml-8">└── Neha Patel <span className="text-emerald-600 font-sans text-xs font-semibold">(Team Lead)</span></div>
            <div className="ml-12">└── Arjun Mehta <span className="text-gray-400 font-sans text-xs">(Junior Dev)</span></div>
            <div className="ml-4">└── Sanya Kapoor <span className="text-emerald-600 font-sans text-xs font-semibold">(Design Lead)</span></div>
            <div className="ml-8">├── Kiran Rao <span className="text-gray-400 font-sans text-xs">(UI Designer)</span></div>
            <div className="ml-8">└── Meera Joshi <span className="text-gray-400 font-sans text-xs">(UX Researcher)</span></div>
          </div>
          <p className="mt-3 text-xs text-gray-400">Your direct manager rates your tasks and signs off your review. Managers are also employees who get reviewed by <em>their</em> manager.</p>
        </div>

        {/* Roles */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Roles & What They Can Do</h2>
          <div className="space-y-4">
            {ROLES.map((role) => (
              <div key={role.name} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{role.icon}</span>
                  <h3 className={`inline-flex rounded-full px-3 py-0.5 text-xs font-bold ring-1 ring-inset ${role.color}`}>{role.name}</h3>
                </div>
                <ul className="space-y-1.5">
                  {role.actions.map((action, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-600">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gray-300" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow */}
        <div className="mb-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Review Workflow</h2>
          <div className="flex flex-col gap-3">
            {WORKFLOW.map((w, i) => (
              <div key={w.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${w.color}`}>{w.step}</div>
                  {i < WORKFLOW.length - 1 && <div className="w-px flex-1 bg-gray-200 my-1" />}
                </div>
                <div className="pb-4">
                  <div className="text-sm font-semibold text-gray-800">{w.label}</div>
                  <div className="mt-0.5 text-xs text-gray-500">{w.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rating System */}
        <div className="mb-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Rating System</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p><strong className="text-gray-800">Three ratings per task:</strong> Self (employee), Manager, and Final (calibrated).</p>
            <p><strong className="text-gray-800">Score rollup:</strong> Task ratings (1-5) bubble up via weighted averages → Objective score → Perspective score → Overall score.</p>
            <p><strong className="text-gray-800">Weightage rules:</strong> Perspectives must sum to 100%. Objectives within a perspective must sum to 100%. Tasks within an objective must sum to 100%.</p>
            <p><strong className="text-gray-800">Final rating priority:</strong> If a Final (calibrated) rating exists, it drives the rollup. Otherwise, Self and Manager scores are shown separately.</p>
          </div>
        </div>

        {/* UI Versions */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4">UI Versions</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {VERSIONS.map((v) => (
              <a key={v.id} href={`/${v.id}/login`}
                className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${v.gradient}`}>
                    <span className="text-[10px] font-bold text-white uppercase">{v.id}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{v.name}</h3>
                </div>
                <p className="text-xs text-gray-400">{v.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Data note */}
        <div className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200">
          <h3 className="text-sm font-bold text-amber-800">Data Persistence</h3>
          <p className="mt-1 text-xs text-amber-700/80">
            All data is stored in your browser&apos;s localStorage. Changes persist across page refreshes and are shared across all 4 versions.
            To reset to the original seed data, open the browser console and run:
          </p>
          <code className="mt-2 block rounded-lg bg-white/60 px-3 py-2 text-xs font-mono text-amber-900">
            localStorage.removeItem(&apos;bigstep_performance_data&apos;)
          </code>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link to="/" className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800">
            Explore Versions
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
