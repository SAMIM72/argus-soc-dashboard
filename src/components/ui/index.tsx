import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn, toneBg, type Tone } from '@/lib/utils'

/* ---------------------------------- Button --------------------------------- */

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-[#04121A] font-semibold hover:bg-[#5ce0f7] shadow-[0_10px_30px_-14px_rgba(53,213,242,0.85)]',
  secondary:
    'bg-white/[0.06] text-primary border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.14]',
  ghost: 'text-secondary hover:text-primary hover:bg-white/[0.05]',
  outline:
    'border border-accent/35 text-accent hover:bg-accent/10 hover:border-accent/60',
  danger:
    'bg-critical/15 text-critical border border-critical/25 hover:bg-critical/25',
}

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[12.5px] gap-1.5 rounded-lg',
  md: 'h-10 px-3.5 text-[13px] gap-2 rounded-lg',
  lg: 'h-11 px-5 text-[14px] gap-2 rounded-xl',
  icon: 'h-9 w-9 rounded-lg justify-center',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}) {
  return (
    <button
      className={cn(
        'inline-flex select-none items-center justify-center whitespace-nowrap font-medium transition-all duration-200',
        'active:scale-[0.975] disabled:pointer-events-none disabled:opacity-45',
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  to,
  ...props
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  to?: string
}) {
  const cls = cn(
    'inline-flex select-none items-center justify-center whitespace-nowrap font-medium transition-all duration-200 active:scale-[0.975]',
    buttonVariants[variant],
    buttonSizes[size],
    className,
  )
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a className={cls} {...props}>
      {children}
    </a>
  )
}

/* ---------------------------------- Badge ---------------------------------- */

export function Badge({
  tone = 'muted',
  className,
  children,
  dot = false,
}: {
  tone?: Tone
  className?: string
  children: ReactNode
  dot?: boolean
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium',
        toneBg[tone],
        className,
      )}
    >
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-dot" />
      )}
      {children}
    </span>
  )
}

/* ---------------------------------- Panel ---------------------------------- */

export function Panel({
  className,
  children,
  hover = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div className={cn('argus-panel', hover && 'argus-panel-hover', className)} {...props}>
      {children}
    </div>
  )
}

export function PanelHeader({
  title,
  subtitle,
  icon,
  action,
  className,
}: {
  title: ReactNode
  subtitle?: ReactNode
  icon?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="flex min-w-0 items-start gap-3">
        {icon && (
          <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-accent">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="truncate text-[13.5px] font-semibold tracking-tight text-primary">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-[12px] leading-relaxed text-secondary">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
  )
}

/* ---------------------------------- Input ---------------------------------- */

export function Input({
  icon,
  suffix,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; suffix?: ReactNode }) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
          {icon}
        </span>
      )}
      <input
        className={cn(
          'h-10 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] text-[13px] text-primary',
          'placeholder:text-secondary/70 transition-all duration-200',
          'hover:border-white/[0.14] focus:border-accent/50 focus:bg-white/[0.045] focus:ring-4 focus:ring-accent/10',
          icon ? 'pl-9' : 'pl-3.5',
          suffix ? 'pr-24' : 'pr-3.5',
          className,
        )}
        style={icon ? { paddingLeft: 38 } : undefined}
        {...props}
      />
      {suffix && (
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{suffix}</div>
      )}
    </div>
  )
}

/* ---------------------------------- Select --------------------------------- */

export function Select<T extends string>({
  value,
  onChange,
  options,
  className,
  ariaLabel,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
  className?: string
  ariaLabel?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className={cn(
          'h-9 w-full cursor-pointer appearance-none rounded-lg border border-white/[0.08] bg-[#0B1322] pl-3 pr-8 text-[12px] text-primary',
          'transition-colors hover:border-white/[0.14] focus:border-accent/50 focus:outline-none',
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#0B1322]">
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-secondary"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </div>
  )
}

/* --------------------------------- Tooltip --------------------------------- */

export function Tooltip({
  label,
  children,
  side = 'top',
  className,
}: {
  label: ReactNode
  children: ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const hasLabel = label !== '' && label !== null && label !== undefined
  const pos = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  }[side]

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? id : undefined} className="inline-flex">
        {children}
      </span>
      <AnimatePresence>
        {open && hasLabel && (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, y: side === 'top' ? 4 : -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className={cn(
              'pointer-events-none absolute z-50 whitespace-nowrap rounded-md border border-white/10 bg-[#0D1626] px-2.5 py-1.5 text-[11px] font-medium text-primary shadow-lift',
              pos,
            )}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

/* ---------------------------------- Modal ---------------------------------- */

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = 'max-w-lg',
}: {
  open: boolean
  onClose: () => void
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  footer?: ReactNode
  width?: string
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 pt-[12vh]">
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
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className={cn(
              'relative z-10 w-full rounded-2xl border border-white/10 bg-[#0B1322] shadow-lift',
              width,
            )}
          >
            <div className="flex items-start justify-between gap-6 border-b border-white/[0.06] p-5">
              <div>
                <h2 className="text-[15px] font-semibold text-primary">{title}</h2>
                {description && (
                  <p className="mt-1 text-[12.5px] leading-relaxed text-secondary">
                    {description}
                  </p>
                )}
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <X size={15} />
              </Button>
            </div>
            <div className="p-5">{children}</div>
            {footer && (
              <div className="flex items-center justify-end gap-2 border-t border-white/[0.06] p-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/* --------------------------------- Skeleton -------------------------------- */

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('argus-skeleton', className)} />
}

/* -------------------------------- Segmented -------------------------------- */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  size?: 'sm' | 'md'
}) {
  const pillId = useId()
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'relative rounded-md font-medium transition-colors',
            size === 'sm' ? 'px-2.5 py-1 text-[11.5px]' : 'px-3 py-1.5 text-[12px]',
            value === o.value
              ? 'text-primary'
              : 'text-secondary hover:text-primary/85',
          )}
        >
          {value === o.value && (
            <motion.span
              layoutId={`segmented-${pillId}`}
              className="absolute inset-0 rounded-md border border-white/[0.08] bg-white/[0.07]"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative z-10">{o.label}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------------------------------- Switch --------------------------------- */

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label?: string
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-200',
        checked
          ? 'border-accent/40 bg-accent/25'
          : 'border-white/10 bg-white/[0.06]',
      )}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 600, damping: 34 }}
        className={cn(
          'absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full',
          checked ? 'left-[18px] bg-accent' : 'left-[3px] bg-secondary',
        )}
      />
    </button>
  )
}

/* --------------------------------- Progress -------------------------------- */

export function Progress({
  value,
  tone = 'accent',
  className,
  height = 6,
}: {
  value: number
  tone?: Tone
  className?: string
  height?: number
}) {
  const bg: Record<Tone, string> = {
    accent: 'bg-accent',
    iris: 'bg-iris',
    success: 'bg-success',
    warning: 'bg-warning',
    critical: 'bg-critical',
    muted: 'bg-secondary',
  }
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-white/[0.06]', className)}
      style={{ height }}
    >
      <motion.div
        className={cn('h-full rounded-full', bg[tone])}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}

/* -------------------------------- Toasts ---------------------------------- */

type Toast = { id: number; title: string; description?: string; tone?: Tone }
const ToastCtx = createContext<(t: Omit<Toast, 'id'>) => void>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const push = (t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { ...t, id }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id))
    }, 4200)
  }

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[min(360px,calc(100vw-40px))] flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="pointer-events-auto overflow-hidden rounded-xl border border-white/10 bg-[#0C1524]/95 p-3.5 shadow-lift backdrop-blur"
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    'mt-1 h-2 w-2 shrink-0 rounded-full',
                    t.tone === 'critical' && 'bg-critical',
                    t.tone === 'warning' && 'bg-warning',
                    t.tone === 'success' && 'bg-success',
                    (!t.tone || t.tone === 'accent') && 'bg-accent',
                  )}
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-primary">{t.title}</p>
                  {t.description && (
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-secondary">
                      {t.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                  className="ml-auto text-secondary transition-colors hover:text-primary"
                  aria-label="Dismiss notification"
                >
                  <X size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)

/* -------------------------------- EmptyState ------------------------------- */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-secondary">
        {icon}
      </div>
      <h3 className="mt-4 text-[14px] font-medium text-primary">{title}</h3>
      <p className="mt-1 max-w-xs text-[12.5px] leading-relaxed text-secondary">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}