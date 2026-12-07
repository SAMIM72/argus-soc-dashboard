import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  badge,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  badge?: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          {badge}
          {eyebrow && <span className="argus-label text-[10px]">{eyebrow}</span>}
        </div>
        <h2 className="mt-1.5 text-[24px] font-semibold leading-tight tracking-tight text-primary sm:text-[27px]">
          {title}
        </h2>
        {description && (
          <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-secondary">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  )
}

export function StatStrip({
  items,
}: {
  items: { label: string; value: ReactNode; hint?: string; tone?: string }[]
}) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3"
        >
          <p className="text-[9.5px] uppercase tracking-[0.12em] text-secondary">{s.label}</p>
          <p className={`argus-mono mt-1.5 text-[19px] font-semibold ${s.tone ?? 'text-primary'}`}>
            {s.value}
          </p>
          {s.hint && <p className="mt-0.5 text-[9.5px] text-secondary/70">{s.hint}</p>}
        </div>
      ))}
    </div>
  )
}