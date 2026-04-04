import { useState, useEffect } from 'react'
import { useAuth } from '../../../contexts/AuthContext'
import { useReviewCycle } from '../../../contexts/ReviewCycleContext'

const THEMES = [
  { id: 'orange', label: 'Warm Orange', colors: { accent: '#f97316', accentLight: '#fff7ed', sidebar: '#1e293b' } },
  { id: 'teal', label: 'Teal', colors: { accent: '#14b8a6', accentLight: '#f0fdfa', sidebar: '#1e293b' } },
  { id: 'rose', label: 'Rose', colors: { accent: '#f43f5e', accentLight: '#fff1f2', sidebar: '#1c1917' } },
  { id: 'blue', label: 'Ocean Blue', colors: { accent: '#3b82f6', accentLight: '#eff6ff', sidebar: '#172554' } },
  { id: 'violet', label: 'Violet', colors: { accent: '#8b5cf6', accentLight: '#f5f3ff', sidebar: '#2e1065' } },
]

function applyTheme(theme) {
  const root = document.documentElement
  root.style.setProperty('--v1-accent', theme.colors.accent)
  root.style.setProperty('--v1-accent-light', theme.colors.accentLight)
  root.style.setProperty('--v1-sidebar', theme.colors.sidebar)
  localStorage.setItem('bigstep_v1_theme', theme.id)
}

export default function TopBar() {
  const { currentUser } = useAuth()
  const { activeCycle } = useReviewCycle()
  const [showPicker, setShowPicker] = useState(false)
  const [activeTheme, setActiveTheme] = useState('orange')

  useEffect(() => {
    const saved = localStorage.getItem('bigstep_v1_theme') || 'orange'
    setActiveTheme(saved) // eslint-disable-line react-hooks/set-state-in-effect
    const theme = THEMES.find((t) => t.id === saved) || THEMES[0]
    applyTheme(theme)
  }, [])

  function handleThemeChange(theme) {
    setActiveTheme(theme.id)
    applyTheme(theme)
    setShowPicker(false)
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-100 bg-white/80 px-6 backdrop-blur-sm relative z-[1000]">
      <div className="flex items-center gap-3">
        {activeCycle && (
          <span className="rounded-lg bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-600 ring-1 ring-inset ring-gray-200">
            {activeCycle.label}
          </span>
        )}
      </div>
      <div className="flex items-center gap-4">
        {/* Color Theme Picker */}
        <div className="relative">
          <button
            onClick={() => setShowPicker(!showPicker)}
            className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs font-medium text-gray-500 ring-1 ring-inset ring-gray-200 transition hover:bg-gray-100"
          >
            <span
              className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/10"
              style={{ backgroundColor: THEMES.find((t) => t.id === activeTheme)?.colors.accent }}
            />
            <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" /></svg>
          </button>
          {showPicker && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowPicker(false)} />
              <div className="absolute right-0 top-full z-[1000] mt-2 w-48 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-gray-100">
                <p className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Color Theme</p>
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                      activeTheme === theme.id ? 'bg-gray-50 font-semibold text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full ring-1 ring-inset ring-black/10"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                    {theme.label}
                    {activeTheme === theme.id && (
                      <svg className="ml-auto h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* User info */}
        {currentUser && (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-800">{currentUser.name}</div>
              <div className="text-[11px] text-gray-400">{currentUser.title}</div>
            </div>
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="h-9 w-9 rounded-full ring-2 ring-gray-100"
            />
          </div>
        )}
      </div>
    </header>
  )
}
