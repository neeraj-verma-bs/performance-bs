import HierarchyView from './HierarchyView'
import { useBasePath } from '../hooks/useBasePath'

export default function HierarchyPage() {
  const basePath = useBasePath()

  return (
    <div className="-m-6 -mb-6">
      <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-2">
        <a
          href={`${basePath}/admin/objectives`}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Objectives
        </a>
      </div>
      <HierarchyView key="org" />
    </div>
  )
}
