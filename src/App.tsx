import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { ToastProvider } from '@/components/ui'
import { Dashboard } from '@/pages/Dashboard'
import { IPIntelligence } from '@/pages/IPIntelligence'
import { Vulnerabilities } from '@/pages/Vulnerabilities'
import { DomainAnalysis, IOCExplorer, ThreatIntelligence } from '@/pages/IntelligencePages'
import { Assets, Incidents, SecurityHeaders } from '@/pages/OperationsPages'
import { ActivityLogs, Docs, Reports, Settings } from '@/pages/SystemPages'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Shell() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return window.localStorage.getItem('argus-sidebar-collapsed') === '1'
    } catch {
      return false
    }
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

  const toggle = () => {
    setCollapsed((v) => {
      const next = !v
      try {
        window.localStorage.setItem('argus-sidebar-collapsed', next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
      if (mod && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        toggle()
      }
      if (e.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-screen">
      <Sidebar
        collapsed={collapsed}
        onToggle={toggle}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div
        className={
          collapsed
            ? 'min-h-screen transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:pl-[68px]'
            : 'min-h-screen transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:pl-[248px]'
        }
      >
        <div>
            <Topbar onMenu={() => setMobileOpen(true)} onOpenSearch={() => setPaletteOpen(true)} />
            <ScrollToTop />
            <main className="mx-auto w-full max-w-[1560px] px-4 py-4 sm:px-6 sm:py-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Routes location={location}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/ip-intelligence" element={<IPIntelligence />} />
                    <Route path="/domain-analysis" element={<DomainAnalysis />} />
                    <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
                    <Route path="/ioc-explorer" element={<IOCExplorer />} />
                    <Route path="/vulnerabilities" element={<Vulnerabilities />} />
                    <Route path="/security-headers" element={<SecurityHeaders />} />
                    <Route path="/incidents" element={<Incidents />} />
                    <Route path="/assets" element={<Assets />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/activity" element={<ActivityLogs />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/docs" element={<Docs />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </motion.div>
              </AnimatePresence>

              <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.05] py-5 text-[10px] text-secondary/50 sm:flex-row">
                <p>
                  ARGUS · Cybersecurity intelligence platform ·{' '}
                  <span className="text-secondary/70">All data simulated</span>
                </p>
                <p className="flex items-center gap-3">
                  <span>v1.0.0</span>
                  <span className="h-2.5 w-px bg-white/10" />
                  <span>Region us-east-1</span>
                  <span className="h-2.5 w-px bg-white/10" />
                  <span className="flex items-center gap-1">
                    <span className="h-1 w-1 rounded-full bg-success" /> Operational
                  </span>
                </p>
              </footer>
            </main>
        </div>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <Shell />
        </ToastProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}