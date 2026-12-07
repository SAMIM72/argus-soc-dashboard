import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownUp,
  Bug,
  Check,
  ChevronRight,
  ExternalLink,
  Filter,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
  Wrench,
  X,
} from 'lucide-react'
import { severityDistribution, vulnerabilities, type Vulnerability } from '@/data/mock'
import {
  Badge,
  Button,
  EmptyState,
  Input,
  Panel,
  PanelHeader,
  Progress,
  Select,
  useToast,
} from '@/components/ui'
import { cn, severityTone } from '@/lib/utils'

type SeverityFilter = 'All' | 'Critical' | 'High' | 'Medium' | 'Low'
type StatusFilter = 'All' | Vulnerability['status']
type SortKey = 'cvss' | 'epss' | 'assets'

const cvssColor = (n: number) =>
  n >= 9 ? 'critical' : n >= 7 ? 'warning' : n >= 4 ? 'accent' : 'success'

export function Vulnerabilities() {
  const toast = useToast()
  const [query, setQuery] = useState('')
  const [severity, setSeverity] = useState<SeverityFilter>('All')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [sort, setSort] = useState<SortKey>('cvss')
  const [selectedId, setSelectedId] = useState<string>(vulnerabilities[0].id)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return vulnerabilities
      .filter((v) => {
        if (severity !== 'All' && v.severity !== severity) return false
        if (status !== 'All' && v.status !== status) return false
        if (!q) return true
        return (
          v.cve.toLowerCase().includes(q) ||
          v.title.toLowerCase().includes(q) ||
          v.asset.toLowerCase().includes(q) ||
          v.product.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => {
        if (sort === 'cvss') return b.cvss - a.cvss
        if (sort === 'epss') return b.epss - a.epss
        return b.assetCount - a.assetCount
      })
  }, [query, severity, status, sort])

  const selected = vulnerabilities.find((v) => v.id === selectedId) ?? null
  const total = severityDistribution.reduce((a, s) => a + s.value, 0)
  const activeFilters = (severity !== 'All' ? 1 : 0) + (status !== 'All' ? 1 : 0) + (query ? 1 : 0)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge tone="critical" dot>
              37 critical
            </Badge>
            <span className="text-[10.5px] text-secondary">
              2,481 findings across 1,284 assets
            </span>
          </div>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight text-primary sm:text-[27px]">
            Vulnerability <span className="text-gradient-accent">center</span>
          </h2>
          <p className="mt-1 text-[12.5px] text-secondary">
            Ranked by exploitability, exposure, and asset criticality.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() =>
              toast({
                title: 'Export queued',
                description: `${rows.length} findings exported as CSV.`,
                tone: 'accent',
              })
            }
          >
            <ExternalLink size={13} /> Export
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() =>
              toast({
                title: 'Remediation sprint created',
                description: 'Critical findings assigned to Platform squad.',
                tone: 'success',
              })
            }
          >
            <Sparkles size={13} /> Create remediation sprint
          </Button>
        </div>
      </div>

      <Panel className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex-1">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="argus-label text-[10px]">Severity distribution</span>
              <span className="text-[10.5px] text-secondary">
                <span className="argus-mono text-primary">{total.toLocaleString()}</span> findings
              </span>
            </div>
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.05]">
              {severityDistribution.map((s) => (
                <motion.div
                  key={s.name}
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.value / total) * 100}%` }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  style={{ background: s.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  title={`${s.name}: ${s.value}`}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {severityDistribution.map((s) => (
                <span key={s.name} className="flex items-center gap-1.5 text-[10.5px] text-secondary">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                  <span className="argus-mono text-primary">{s.value}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="hidden h-14 w-px bg-white/[0.06] lg:block" />
          <div className="grid grid-cols-3 gap-4 lg:w-[280px]">
            {[
              { label: 'Exploited in wild', value: '23', tone: 'text-critical' },
              { label: 'Avg CVSS', value: '8.1', tone: 'text-primary' },
              { label: 'SLA compliance', value: '94%', tone: 'text-success' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-[9.5px] uppercase tracking-wider text-secondary">{s.label}</p>
                <p className={cn('argus-mono mt-1 text-[17px] font-semibold', s.tone)}>{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-white/[0.06] p-4">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex-1">
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search CVE, product, or asset..."
                    icon={<Search size={14} />}
                    suffix={
                      query ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setQuery('')}
                          aria-label="Clear search"
                          className="h-7 px-2"
                        >
                          <X size={12} />
                        </Button>
                      ) : undefined
                    }
                  />
                </div>
                <Select
                  ariaLabel="Filter by status"
                  value={status}
                  onChange={(v) => setStatus(v as StatusFilter)}
                  className="sm:w-[150px]"
                  options={[
                    { value: 'All', label: 'All statuses' },
                    { value: 'Open', label: 'Open' },
                    { value: 'In progress', label: 'In progress' },
                    { value: 'Mitigated', label: 'Mitigated' },
                    { value: 'Accepted risk', label: 'Accepted risk' },
                  ]}
                />
                <Select
                  ariaLabel="Sort findings"
                  value={sort}
                  onChange={(v) => setSort(v as SortKey)}
                  className="sm:w-[150px]"
                  options={[
                    { value: 'cvss', label: 'Sort: CVSS' },
                    { value: 'epss', label: 'Sort: EPSS' },
                    { value: 'assets', label: 'Sort: Assets' },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 flex items-center gap-1 text-[10.5px] text-secondary">
                  <Filter size={11} /> Severity
                </span>
                {(['All', 'Critical', 'High', 'Medium', 'Low'] as SeverityFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSeverity(s)}
                    className={cn(
                      'rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all',
                      severity === s
                        ? 'border-accent/30 bg-accent/10 text-accent'
                        : 'border-white/[0.07] bg-white/[0.02] text-secondary hover:border-white/[0.13] hover:text-primary',
                    )}
                  >
                    {s}
                    {s !== 'All' && (
                      <span className="ml-1.5 font-mono text-[9.5px] opacity-70">
                        {vulnerabilities.filter((v) => v.severity === s).length}
                      </span>
                    )}
                  </button>
                ))}
                {activeFilters > 0 && (
                  <button
                    onClick={() => {
                      setQuery('')
                      setSeverity('All')
                      setStatus('All')
                    }}
                    className="ml-auto flex items-center gap-1 text-[10.5px] text-secondary hover:text-primary"
                  >
                    <X size={10} /> Clear {activeFilters}
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-[10.5px] text-secondary">
                <span className="argus-mono text-primary">{rows.length}</span> findings
                <span className="mx-1.5 text-secondary/40">·</span>
                sorted by {sort === 'cvss' ? 'CVSS' : sort === 'epss' ? 'EPSS' : 'asset count'}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-secondary/60">
                <ArrowDownUp size={10} /> click a column
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse">
                <thead>
                  <tr className="border-y border-white/[0.06] bg-white/[0.015]">
                    {['Finding', 'Severity', 'CVSS', 'EPSS', 'Assets', 'Status'].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-2.5 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-secondary"
                      >
                        {h}
                      </th>
                    ))}
                    <th className="w-8 px-2" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((v) => {
                    const active = v.id === selectedId
                    const tone = severityTone(v.severity)
                    return (
                      <tr
                        key={v.id}
                        onClick={() => setSelectedId(v.id)}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelectedId(v.id)
                          }
                        }}
                        className={cn(
                          'group cursor-pointer border-b border-white/[0.04] transition-colors last:border-0',
                          active ? 'bg-accent/[0.05]' : 'hover:bg-white/[0.025]',
                        )}
                      >
                        <td className="relative px-4 py-3">
                          {active && (
                            <motion.span
                              layoutId="vuln-row-active"
                              className="absolute inset-y-0 left-0 w-[2px] bg-accent"
                            />
                          )}
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11.5px] text-accent">{v.cve}</span>
                            {v.kev && (
                              <span className="rounded border border-critical/25 bg-critical/10 px-1 py-px text-[8.5px] font-medium uppercase tracking-wide text-critical">
                                KEV
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 max-w-[280px] truncate text-[11.5px] text-primary">
                            {v.title}
                          </p>
                          <p className="text-[9.5px] text-secondary/70">{v.product}</p>
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={tone} className="capitalize">
                            {v.severity}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              'argus-mono text-[12px] font-medium',
                              cvssColor(v.cvss) === 'critical' && 'text-critical',
                              cvssColor(v.cvss) === 'warning' && 'text-warning',
                              cvssColor(v.cvss) === 'accent' && 'text-accent',
                              cvssColor(v.cvss) === 'success' && 'text-success',
                            )}
                          >
                            {v.cvss.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="argus-mono text-[11px] text-secondary">
                              {(v.epss * 100).toFixed(1)}%
                            </span>
                            <div className="w-10">
                              <Progress
                                value={v.epss * 100}
                                tone={v.epss > 0.7 ? 'critical' : v.epss > 0.3 ? 'warning' : 'muted'}
                                height={3}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="argus-mono text-[11.5px] text-primary">{v.assetCount}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              'text-[11px]',
                              v.status === 'Open' && 'text-critical',
                              v.status === 'In progress' && 'text-warning',
                              v.status === 'Mitigated' && 'text-success',
                              v.status === 'Accepted risk' && 'text-secondary',
                            )}
                          >
                            {v.status}
                          </span>
                        </td>
                        <td className="px-2 py-3">
                          <ChevronRight
                            size={13}
                            className={cn(
                              'text-secondary/40 transition-colors',
                              active && 'text-accent',
                              'group-hover:text-secondary',
                            )}
                          />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {rows.length === 0 && (
              <EmptyState
                icon={<Bug size={20} />}
                title="No findings match your filters"
                description="Try widening the severity range or clearing the search query."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setQuery('')
                      setSeverity('All')
                      setStatus('All')
                    }}
                  >
                    Reset filters
                  </Button>
                }
              />
            )}

            <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5">
              <span className="text-[10px] text-secondary/60">
                Showing {rows.length} of {vulnerabilities.length} findings
              </span>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="ghost" size="sm" className="text-secondary/50" disabled>
                  Next
                </Button>
              </div>
            </div>
          </Panel>
        </div>

        <div className="xl:col-span-4">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 xl:sticky xl:top-20"
              >
                <Panel className="overflow-hidden">
                  <div className="relative border-b border-white/[0.06] p-5">
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl"
                      style={{
                        background:
                          selected.severity === 'Critical'
                            ? 'rgba(255,82,99,0.13)'
                            : selected.severity === 'High'
                              ? 'rgba(245,185,66,0.12)'
                              : 'rgba(53,213,242,0.1)',
                      }}
                    />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge tone={severityTone(selected.severity)} className="capitalize">
                            {selected.severity}
                          </Badge>
                          {selected.kev && <Badge tone="critical">CISA KEV</Badge>}
                          <Badge tone="muted">{selected.status}</Badge>
                        </div>
                        <p className="mt-2.5 font-mono text-[12px] text-accent">
                          {selected.cve}
                        </p>
                        <h3 className="mt-1 text-[14.5px] font-semibold leading-snug text-primary">
                          {selected.title}
                        </h3>
                      </div>
                    </div>

                    <div className="relative mt-4 grid grid-cols-3 gap-2">
                      {[
                        { label: 'CVSS', value: selected.cvss.toFixed(1), tone: 'text-critical' },
                        {
                          label: 'EPSS',
                          value: `${(selected.epss * 100).toFixed(1)}%`,
                          tone: 'text-warning',
                        },
                        { label: 'Assets', value: String(selected.assetCount), tone: 'text-primary' },
                      ].map((s) => (
                        <div
                          key={s.label}
                          className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                        >
                          <p className="text-[9px] uppercase tracking-wider text-secondary">
                            {s.label}
                          </p>
                          <p className={cn('argus-mono mt-0.5 text-[16px] font-semibold', s.tone)}>
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="argus-label text-[9.5px]">Affected assets</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10.5px] text-primary">
                        <Target size={10} className="text-secondary" /> {selected.asset}
                        <span className="text-secondary/60">
                          {selected.assetCount > 1 ? `+${selected.assetCount - 1}` : ''}
                        </span>
                      </span>
                      <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10.5px] text-secondary">
                        first seen {selected.firstSeen}
                      </span>
                    </div>

                    <div className="mt-4 rounded-xl border border-success/15 bg-success/[0.04] p-3">
                      <p className="flex items-center gap-1.5 text-[11px] font-medium text-success">
                        <Wrench size={11} /> Remediation
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-secondary">
                        {selected.remediation}
                      </p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        onClick={() =>
                          toast({
                            title: 'Remediation task created',
                            description: `${selected.cve} assigned to Platform squad.`,
                            tone: 'success',
                          })
                        }
                      >
                        <Check size={12} /> Assign fix
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          toast({
                            title: 'Risk accepted',
                            description: `${selected.cve} marked as accepted with compensating controls.`,
                            tone: 'warning',
                          })
                        }
                      >
                        Accept risk
                      </Button>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-3">
                      {[
                        { icon: ShieldAlert, label: 'Exploit maturity', value: selected.kev ? 'Weaponized' : 'Proof of concept' },
                        { icon: Target, label: 'Exposure', value: selected.assetCount > 20 ? 'Fleet-wide' : 'Targeted' },
                        { icon: Bug, label: 'Product', value: selected.product },
                      ].map((r) => (
                        <div key={r.label} className="flex items-center gap-2 text-[10.5px]">
                          <r.icon size={11} className="text-secondary" />
                          <span className="text-secondary">{r.label}</span>
                          <span className="ml-auto text-primary">{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Panel>

                <Panel className="p-4">
                  <PanelHeader
                    title="Similar findings"
                    subtitle="Same product family"
                    icon={<Bug size={13} />}
                  />
                  <ul className="mt-3 space-y-1">
                    {vulnerabilities
                      .filter((v) => v.id !== selected.id)
                      .sort((a, b) => b.cvss - a.cvss)
                      .slice(0, 3)
                      .map((v) => (
                        <li key={v.id}>
                          <button
                            onClick={() => setSelectedId(v.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-white/[0.03]"
                          >
                            <span
                              className={cn(
                                'h-1.5 w-1.5 shrink-0 rounded-full',
                                v.severity === 'Critical' && 'bg-critical',
                                v.severity === 'High' && 'bg-warning',
                                v.severity === 'Medium' && 'bg-accent',
                                v.severity === 'Low' && 'bg-secondary',
                              )}
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-mono text-[10.5px] text-primary">
                                {v.cve}
                              </span>
                              <span className="block truncate text-[9.5px] text-secondary">
                                {v.title}
                              </span>
                            </span>
                            <span className="argus-mono text-[10.5px] text-secondary">
                              {v.cvss.toFixed(1)}
                            </span>
                          </button>
                        </li>
                      ))}
                  </ul>
                </Panel>
              </motion.div>
            ) : (
              <Panel>
                <EmptyState
                  icon={<Bug size={20} />}
                  title="Select a finding"
                  description="Choose a row to inspect CVSS scoring, exposure, and remediation guidance."
                />
              </Panel>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}