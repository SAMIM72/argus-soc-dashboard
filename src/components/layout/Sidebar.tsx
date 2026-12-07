import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronsLeft,
  ChevronsRight,
  Command,
  ShieldCheck,
  X,
} from 'lucide-react'
import { navGroups } from '@/config/nav'
import { cn } from '@/lib/utils'
import { Tooltip } from '@/components/ui'

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="argus-logo" x1="4" y1="4" x2="28" y2="28">
          <stop stopColor="#35D5F2" />
          <stop offset="1" stopColor="#786BFF" />
        </linearGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13"
        stroke="url(#argus-logo)"
        strokeWidth="1"
        strokeDasharray="1.5 3.6"
        opacity="0.55"
      />
      <path
        d="M3 16c3.6-5.2 8.1-7.8 13-7.8S25.4 10.8 29 16c-3.6 5.2-8.1 7.8-13 7.8S6.6 21.2 3 16Z"
        stroke="url(#argus-logo)"
        strokeWidth="1.5"
        fill="rgba(53,213,242,0.06)"
      />
      <circle cx="16" cy="16" r="4.6" stroke="url(#argus-logo)" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="1.8" fill="url(#argus-logo)" />
    </svg>
  )
}

export function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}: {
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onMobileClose: () => void
}) {
  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            className="fixed inset-0 z-40 bg-[#03060B]/70 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.06] bg-[#080D16]/95 backdrop-blur-xl',
          'transition-[width,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          collapsed ? 'w-[68px]' : 'w-[248px]',
        )}
      >
        <div
          className={cn(
            'flex h-[64px] items-center gap-2.5 px-4',
            collapsed && 'justify-center px-0',
          )}
        >
          <LogoMark size={30} />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex min-w-0 items-center gap-2 overflow-hidden"
              >
                <span className="truncate text-[14px] font-semibold tracking-[0.14em] text-primary">
                  ARGUS
                </span>
                <span className="rounded border border-white/10 bg-white/[0.04] px-1 py-px font-mono text-[9px] text-secondary">
                  v1.0
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={onMobileClose}
            className="ml-auto text-secondary hover:text-primary lg:hidden"
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mx-4 h-px bg-white/[0.06]" />

        <nav className="argus-scroll-thin flex-1 overflow-y-auto px-2.5 py-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-5 last:mb-1">
              {!collapsed && (
                <p className="argus-label mb-1.5 px-2.5 text-[10px]">{group.label}</p>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.to}>
                      <Tooltip
                        side="right"
                        label={collapsed ? item.label : ''}
                        className="w-full"
                      >
                        <NavLink
                          to={item.to}
                          end={item.to === '/'}
                          onClick={onMobileClose}
                          className={({ isActive }) =>
                            cn(
                              'group relative flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] font-medium transition-colors duration-200',
                              collapsed && 'justify-center px-0',
                              isActive
                                ? 'text-primary'
                                : 'text-secondary hover:bg-white/[0.04] hover:text-primary/90',
                            )
                          }
                        >
                          {({ isActive }) => (
                            <>
                              {isActive && (
                                <motion.span
                                  layoutId="nav-active"
                                  className="absolute inset-0 rounded-lg border border-accent/15 bg-accent/[0.08]"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 480,
                                    damping: 38,
                                  }}
                                />
                              )}
                              {isActive && (
                                <motion.span
                                  layoutId="nav-active-bar"
                                  className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_rgba(53,213,242,0.8)]"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 480,
                                    damping: 38,
                                  }}
                                />
                              )}
                              <Icon
                                size={16}
                                strokeWidth={1.8}
                                className={cn(
                                  'relative z-10 shrink-0 transition-colors',
                                  isActive
                                    ? 'text-accent'
                                    : 'text-secondary group-hover:text-primary/80',
                                )}
                              />
                              {!collapsed && (
                                <>
                                  <span className="relative z-10 truncate">{item.label}</span>
                                  {item.badge && (
                                    <span
                                      className={cn(
                                        'relative z-10 ml-auto rounded px-1.5 py-px font-mono text-[10px]',
                                        isActive
                                          ? 'bg-accent/15 text-accent'
                                          : 'bg-critical/[0.12] text-critical/90',
                                      )}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </>
                              )}
                            </>
                          )}
                        </NavLink>
                      </Tooltip>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/[0.06] p-3">
          <div
            className={cn(
              'mb-2 flex items-center gap-2 rounded-lg border border-success/15 bg-success/[0.05] px-2.5 py-2',
              collapsed && 'justify-center border-transparent bg-transparent px-0',
            )}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-success">All systems operational</p>
                <p className="font-mono text-[9.5px] text-secondary">99.99% uptime · 42ms</p>
              </div>
            )}
          </div>

          <button
            onClick={onToggle}
            className={cn(
              'hidden h-8 w-full items-center gap-2 rounded-lg px-2.5 text-[11.5px] text-secondary transition-colors hover:bg-white/[0.04] hover:text-primary lg:flex',
              collapsed && 'justify-center px-0',
            )}
          >
            {collapsed ? <ChevronsRight size={15} /> : <ChevronsLeft size={15} />}
            {!collapsed && <span className="flex items-center gap-1.5">Collapse <Command size={10} /> B</span>}
          </button>
        </div>
      </aside>
    </>
  )
}

export function SidebarStatusIcon() {
  return <ShieldCheck size={14} className="text-success" />
}