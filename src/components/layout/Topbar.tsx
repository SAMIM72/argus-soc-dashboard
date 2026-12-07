import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Menu,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { pageMeta } from '@/config/nav'
import { cn, timeAgo } from '@/lib/utils'
import { Badge, Button, Tooltip, useToast } from '@/components/ui'

const notifications = [
  {
    id: 1,
    title: 'Critical CVE matched on edge-gw-03',
    body: 'CVE-2024-3400 · internet-facing',
    time: 16,
    tone: 'critical' as const,
  },
  {
    id: 2,
    title: 'Impossible travel blocked',
    body: 'j.morris@acme.io · session revoked',
    time: 2,
    tone: 'critical' as const,
  },
  {
    id: 3,
    title: 'Intelligence sync complete',
    body: '14 feeds · 2,481 new indicators',
    time: 64,
    tone: 'accent' as const,
  },
]

export function Topbar({
  onMenu,
  onOpenSearch,
}: {
  onMenu: () => void
  onOpenSearch: () => void
}) {
const location = useLocation()
  const navigate = useNavigate()
  const toast = useToast()
  const meta = pageMeta[location.pathname] ?? { title: 'ARGUS', eyebrow: 'System' }
  const [notifOpen, setNotifOpen] = useState(false)
  const [read, setRead] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-[64px] items-center gap-3 border-b border-white/[0.06] bg-[#070B12]/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        onClick={onMenu}
        className="grid h-9 w-9 place-items-center rounded-lg text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={17} />
      </button>

      <div className="min-w-0">
        <p className="argus-label text-[10px] leading-none">{meta.eyebrow}</p>
        <h1 className="mt-1 truncate text-[15px] font-semibold tracking-tight text-primary">
          {meta.title}
        </h1>
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={onOpenSearch}
          className="group hidden h-9 w-[200px] min-w-0 items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 text-left transition-all hover:border-white/[0.13] hover:bg-white/[0.045] md:flex xl:w-[300px]"
        >
          <Search size={14} className="shrink-0 text-secondary group-hover:text-primary/80" />
          <span className="min-w-0 flex-1 truncate text-[12px] text-secondary">Search anything...</span>
          <kbd className="flex items-center gap-0.5 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-secondary">
            ⌘K
          </kbd>
        </button>

        <Tooltip label="Command palette (⌘K)">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenSearch}
            className="md:hidden"
            aria-label="Search"
          >
            <Search size={16} />
          </Button>
        </Tooltip>

        <div className="hidden items-center gap-1.5 rounded-lg border border-success/15 bg-success/[0.05] px-2.5 py-1.5 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
          <span className="text-[11px] font-medium text-success">Operational</span>
        </div>

        <div className="relative" ref={ref}>
          <Tooltip label="Notifications" side="bottom">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifications"
              className="relative"
            >
              <Bell size={16} />
              {!read && (
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-critical ring-2 ring-[#070B12]" />
              )}
            </Button>
          </Tooltip>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 top-11 z-50 w-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#0B1322] shadow-lift"
              >
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <p className="text-[12.5px] font-semibold text-primary">Notifications</p>
                    {!read && <Badge tone="critical">3 new</Badge>}
                  </div>
                  <button
                    onClick={() => setRead(true)}
                    className="text-[11px] font-medium text-accent hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <ul className="max-h-[320px] overflow-y-auto">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className="group flex gap-3 border-b border-white/[0.04] px-4 py-3 transition-colors last:border-0 hover:bg-white/[0.03]"
                    >
                      <span
                        className={cn(
                          'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                          n.tone === 'critical' ? 'bg-critical' : 'bg-accent',
                          !read && 'animate-pulse-dot',
                        )}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-medium text-primary">
                          {n.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-secondary">{n.body}</p>
                        <p className="mt-1 font-mono text-[10px] text-secondary/70">
                          {timeAgo(n.time)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-2 border-t border-white/[0.06] px-4 py-2.5">
                  <ShieldAlert size={13} className="text-secondary" />
                  <p className="text-[10.5px] text-secondary">
                    Alert routing rules are managed in Settings.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Tooltip label="Help & docs" side="bottom">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Help & documentation"
            className="hidden sm:inline-flex"
            onClick={() => navigate('/docs')}
          >
            <CircleHelp size={16} />
          </Button>
        </Tooltip>

        <div className="mx-1 hidden h-6 w-px bg-white/[0.07] sm:block" />

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            className="group flex items-center gap-2 rounded-lg py-1 pl-1 pr-1.5 transition-colors hover:bg-white/[0.04]"
          >
            <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-accent/25 to-iris/25 text-[11.5px] font-semibold text-primary">
              AM
              <span className="absolute -bottom-2 -right-2 h-4 w-4 rounded-full bg-success/20 blur-[3px]" />
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[11.5px] font-medium leading-tight text-primary">
                A. Mercer
              </span>
              <span className="block text-[10px] leading-tight text-secondary">
                SOC Analyst · L3
              </span>
            </span>
            <ChevronDown
              size={13}
              className={cn(
                'hidden text-secondary transition-transform sm:block',
                profileOpen && 'rotate-180',
              )}
            />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                role="menu"
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 top-11 z-50 w-[248px] overflow-hidden rounded-xl border border-white/10 bg-[#0B1322] shadow-lift"
              >
                <div className="border-b border-white/[0.06] px-4 py-3">
                  <p className="text-[12.5px] font-semibold text-primary">A. Mercer</p>
                  <p className="mt-0.5 truncate text-[11px] text-secondary">
                    a.mercer@acme.io · SOC Analyst L3
                  </p>
                </div>
                <div className="p-1.5">
                  {[
                    { label: 'Profile & preferences', to: '/settings' },
                    { label: 'Notification rules', to: '/settings' },
                    { label: 'Documentation', to: '/docs' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      role="menuitem"
                      onClick={() => {
                        navigate(item.to)
                        setProfileOpen(false)
                      }}
                      className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-[12px] text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary"
                    >
                      {item.label}
                    </button>
                  ))}
                  <div className="my-1 h-px bg-white/[0.06]" />
                  <button
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false)
                      toast({
                        title: 'Signed out',
                        description: 'Demo session only — no real session was ended.',
                        tone: 'muted',
                      })
                    }}
                    className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-[12px] text-critical transition-colors hover:bg-critical/10"
                  >
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}

export function TopbarHint() {
  return (
    <div className="hidden items-center gap-1.5 text-[11px] text-secondary lg:flex">
      <Sparkles size={12} className="text-accent" />
      Live telemetry stream
    </div>
  )
}