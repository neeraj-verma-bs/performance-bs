import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import { ReviewCycleProvider } from './contexts/ReviewCycleContext'

// V1 components (current warm orange theme)
import V1LoginPage from './v1/components/auth/LoginPage'
import V1AppShell from './v1/components/layout/AppShell'
import V1ObjectiveBuilder from './v1/components/admin/ObjectiveBuilder'
import V1EmployeeDashboard from './v1/components/employee/EmployeeDashboard'
import V1TeamPage from './v1/components/team/TeamPage'

// V2 components (warm professional + teal accent)
import V2LoginPage from './v2/components/auth/LoginPage'
import V2AppShell from './v2/components/layout/AppShell'
import V2ObjectiveBuilder from './v2/components/admin/ObjectiveBuilder'
import V2EmployeeDashboard from './v2/components/employee/EmployeeDashboard'
import V2TeamPage from './v2/components/team/TeamPage'

// V3 components (cool neutral + indigo accent)
import V3LoginPage from './v3/components/auth/LoginPage'
import V3AppShell from './v3/components/layout/AppShell'
import V3ObjectiveBuilder from './v3/components/admin/ObjectiveBuilder'
import V3EmployeeDashboard from './v3/components/employee/EmployeeDashboard'
import V3TeamPage from './v3/components/team/TeamPage'

// Common pages
import GuidePage from './pages/GuidePage'
import HierarchyPage from './pages/HierarchyPage'
import TeamHierarchyPage from './pages/TeamHierarchyPage'

// V4 components (fresh green split-panel dashboard)
import V4LoginPage from './v4/components/auth/LoginPage'
import V4AppShell from './v4/components/layout/AppShell'
import V4ObjectiveBuilder from './v4/components/admin/ObjectiveBuilder'
import V4EmployeeDashboard from './v4/components/employee/EmployeeDashboard'
import V4TeamPage from './v4/components/team/TeamPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReviewCycleProvider>
          <Routes>
            {/* Common pages */}
            <Route path="/" element={<VersionSelector />} />
            <Route path="/guide" element={<GuidePage />} />

            {/* V1 — Warm Orange */}
            <Route path="/v1/login" element={<V1LoginPage/>} />
            <Route element={<V1AppShell/>}>
              <Route path="/v1/admin/objectives" element={<V1ObjectiveBuilder />} />
              <Route path="/v1/admin/hierarchy" element={<HierarchyPage />} />
              <Route path="/v1/employee/:employeeId/review" element={<V1EmployeeDashboard />} />
              <Route path="/v1/team" element={<TeamHierarchyPage />} />
            </Route>

            {/* V2 — Warm Professional Teal */}
            <Route path="/v2/login" element={<V2LoginPage/>} />
            <Route element={<V2AppShell/>}>
              <Route path="/v2/admin/objectives" element={<V2ObjectiveBuilder />} />
              <Route path="/v2/admin/hierarchy" element={<HierarchyPage />} />
              <Route path="/v2/employee/:employeeId/review" element={<V2EmployeeDashboard />} />
              <Route path="/v2/team" element={<TeamHierarchyPage />} />
            </Route>

            {/* V3 — Cool Neutral Indigo */}
            <Route path="/v3/login" element={<V3LoginPage/>} />
            <Route element={<V3AppShell/>}>
              <Route path="/v3/admin/objectives" element={<V3ObjectiveBuilder />} />
              <Route path="/v3/admin/hierarchy" element={<HierarchyPage />} />
              <Route path="/v3/employee/:employeeId/review" element={<V3EmployeeDashboard />} />
              <Route path="/v3/team" element={<TeamHierarchyPage />} />
            </Route>

            {/* V4 — Fresh Green Split-Panel */}
            <Route path="/v4/login" element={<V4LoginPage/>} />
            <Route element={<V4AppShell/>}>
              <Route path="/v4/admin/objectives" element={<V4ObjectiveBuilder />} />
              <Route path="/v4/admin/hierarchy" element={<HierarchyPage />} />
              <Route path="/v4/employee/:employeeId/review" element={<V4EmployeeDashboard />} />
              <Route path="/v4/team" element={<TeamHierarchyPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ReviewCycleProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

function VersionSelector() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-50">
      <div className="w-full max-w-4xl px-6">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4">
            <img src="/logo.svg" alt="BigStep" className="h-10 mx-auto" />
          </div>
          <p className="mt-2 text-sm text-gray-400">Choose a UI version to explore</p>
          <a href="/guide" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-500 shadow-sm ring-1 ring-gray-200 transition hover:ring-gray-300 hover:text-gray-700">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>
            How to use this simulator
          </a>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a href="/v1/login" className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-orange-200">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-amber-500">
              <span className="text-sm font-bold text-white">V1</span>
            </div>
            <h3 className="font-semibold text-gray-900">Warm Orange</h3>
            <p className="mt-1 text-xs text-gray-400">Current design with warm accents</p>
          </a>
          <a href="/v2/login" className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-teal-200">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500">
              <span className="text-sm font-bold text-white">V2</span>
            </div>
            <h3 className="font-semibold text-gray-900">Warm Professional</h3>
            <p className="mt-1 text-xs text-gray-400">Teal accent, bento KPI layout</p>
          </a>
          <a href="/v3/login" className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-indigo-200">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500">
              <span className="text-sm font-bold text-white">V3</span>
            </div>
            <h3 className="font-semibold text-gray-900">Cool Neutral</h3>
            <p className="mt-1 text-xs text-gray-400">Indigo accent, minimal density</p>
          </a>
          <a href="/v4/login" className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition-all hover:shadow-md hover:ring-emerald-200">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-green-500">
              <span className="text-sm font-bold text-white">V4</span>
            </div>
            <h3 className="font-semibold text-gray-900">Fresh Green</h3>
            <p className="mt-1 text-xs text-gray-400">Split-panel, charts, dashboard</p>
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
