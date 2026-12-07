import type { ReactNode } from 'react'

export function ChartTooltip({
  active,
  payload,
  label,
  formatter,
  labelFormatter,
}: {
  active?: boolean
  payload?: Array<{ name?: string; value?: number | string; color?: string; dataKey?: string }>
  label?: string | number
  formatter?: (value: number, name: string) => string
  labelFormatter?: (label: string | number) => string
}) {
  if (!active || !payload || payload.length === 0) return null
  return (
    <div className="rounded-lg border border-white/10 bg-[#0A1220]/95 px-3 py-2 shadow-lift backdrop-blur">
      <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-secondary">
        {labelFormatter ? labelFormatter(label ?? '') : label}
      </p>
      <div className="space-y-1">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2 text-[11.5px]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: p.color }}
            />
            <span className="capitalize text-secondary">{p.name}</span>
            <span className="argus-mono ml-auto font-medium text-primary">
              {formatter && typeof p.value === 'number'
                ? formatter(p.value, p.name ?? '')
                : p.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ChartLegend({
  items,
}: {
  items: { label: string; color: string; value?: ReactNode }[]
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5 text-[10.5px] text-secondary">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: i.color }} />
          {i.label}
          {i.value && <span className="argus-mono text-primary">{i.value}</span>}
        </span>
      ))}
    </div>
  )
}