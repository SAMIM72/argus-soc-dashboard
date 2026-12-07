import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CornerDownLeft, Search, Sparkles } from 'lucide-react'
import { allNavItems } from '@/config/nav'
import { cn } from '@/lib/utils'
import { useToast } from '@/components/ui'

type Row = {
  id: string
  label: string
  hint: string
  group: string
  icon: React.ReactNode
  run: () => void
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const navigate = useNavigate()
  const toast = useToast()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const rows: Row[] = useMemo(() => {
    const navRows: Row[] = allNavItems.map((item) => {
      const Icon = item.icon
      return {
        id: `nav-${item.to}`,
        label: item.label,
        hint: item.to,
        group: 'Navigate',
        icon: <Icon size={15} />,
        run: () => {
          navigate(item.to)
          onClose()
        },
      }
    })

    const actionRows: Row[] = [
      {
        id: 'sync',
        label: 'Run intelligence synchronization',
        hint: 'Sync 14 feeds',
        group: 'Actions',
        icon: <Sparkles size={15} />,
        run: () => {
          toast({
            title: 'Intelligence sync started',
            description: 'Streaming 14 feeds · 2,481 indicators queued.',
            tone: 'accent',
          })
          onClose()
        },
      },
      {
        id: 'export',
        label: 'Export executive briefing',
        hint: 'PDF · November',
        group: 'Actions',
        icon: <ArrowRight size={15} />,
        run: () => {
          toast({
            title: 'Export queued',
            description: 'Executive Security Briefing will download shortly.',
            tone: 'success',
          })
          onClose()
        },
      },
      {
        id: 'isolate',
        label: 'Isolate host 10.42.7.19',
        hint: 'EDR containment',
        group: 'Actions',
        icon: <ArrowRight size={15} />,
        run: () => {
          toast({
            title: 'Host isolation requested',
            description: 'EDR policy will isolate 10.42.7.19 within 30s.',
            tone: 'warning',
          })
          onClose()
        },
      },
    ]

    return [...navRows, ...actionRows]
  }, [navigate, onClose, toast])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter(
      (r) =>
        r.label.toLowerCase().includes(q) ||
        r.hint.toLowerCase().includes(q) ||
        r.group.toLowerCase().includes(q),
    )
  }, [query, rows])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      window.setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActive((i) => Math.min(filtered.length - 1, i + 1))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActive((i) => Math.max(0, i - 1))
      }
      if (e.key === 'Enter' && filtered[active]) {
        e.preventDefault()
        filtered[active].run()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, active, onClose])

  let lastGroup = ''

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center p-4 pt-[10vh]">
          <motion.div
            className="fixed inset-0 bg-[#03060B]/75 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0A1220]/95 shadow-lift backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search size={16} className="text-secondary" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, actions, or paste an IOC..."
                className="h-12 flex-1 bg-transparent text-[13.5px] text-primary outline-none placeholder:text-secondary/70"
              />
              <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-secondary">
                ESC
              </kbd>
            </div>

            <div className="argus-scroll-thin max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-3 py-10 text-center">
                  <p className="text-[13px] text-primary">No results for “{query}”</p>
                  <p className="mt-1 text-[11.5px] text-secondary">
                    Try a page name, or open IOC Explorer to search indicators.
                  </p>
                </div>
              )}
              {filtered.map((row, i) => {
                const showGroup = row.group !== lastGroup
                lastGroup = row.group
                return (
                  <div key={row.id}>
                    {showGroup && (
                      <p className="argus-label px-2.5 pb-1 pt-2.5 text-[10px]">{row.group}</p>
                    )}
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={row.run}
                      className={cn(
                        'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors',
                        active === i ? 'bg-white/[0.06]' : 'hover:bg-white/[0.035]',
                      )}
                    >
                      <span
                        className={cn(
                          'grid h-7 w-7 place-items-center rounded-md border',
                          active === i
                            ? 'border-accent/25 bg-accent/10 text-accent'
                            : 'border-white/[0.07] bg-white/[0.03] text-secondary',
                        )}
                      >
                        {row.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12.5px] text-primary">
                          {row.label}
                        </span>
                        <span className="block truncate font-mono text-[10px] text-secondary">
                          {row.hint}
                        </span>
                      </span>
                      {active === i && (
                        <CornerDownLeft size={12} className="text-secondary" />
                      )}
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5">
              <div className="flex items-center gap-3 text-[10.5px] text-secondary">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-white/10 px-1 font-mono">↑</kbd>
                  <kbd className="rounded border border-white/10 px-1 font-mono">↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-white/10 px-1 font-mono">↵</kbd>
                  open
                </span>
              </div>
              <span className="flex items-center gap-1 text-[10.5px] text-secondary">
                <Sparkles size={10} className="text-accent" />
                ARGUS command index
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}