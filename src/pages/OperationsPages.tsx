import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Boxes,
  Check,
  CircleDot,
  Clock3,
  Cpu,
  Globe2,
  HardDrive,
  Layers,
  Lock,
  MonitorSmartphone,
  Network,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Siren,
  TriangleAlert,
  User,
  Wrench,
} from 'lucide-react'
import { assetInventory, headerFindings, incidents } from '@/data/mock'
import {
  Badge,
  Button,
  EmptyState,
  Input,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  Select,
  useToast,
} from '@/components/ui'
import { PageHeader, StatStrip } from '@/components/layout/PageHeader'
import { cn, severityTone } from '@/lib/utils'

/* ------------------------------- Security headers ------------------------------ */

const assetCompliance = [
  { asset: 'edge-gw-03', score: 42, findings: 3, tone: 'critical' as const },
  { asset: 'web-prod-14', score: 68, findings: 2, tone: 'warning' as const },
  { asset: 'api-gateway', score: 91, findings: 1, tone: 'accent' as const },
  { asset: 'vpn.acme.com', score: 100, findings: 0, tone: 'success' as const },
]

export function SecurityHeaders() {
  const toast = useToast()
  const [filter, setFilter] = useState<'All' | 'Fail' | 'Weak' | 'Pass'>('All')

  const rows = headerFindings.filter((h) => filter === 'All' || h.status === filter)

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="warning">Posture</Badge>}
        eyebrow="Security Operations"
        title={<>Security <span className="text-gradient-accent">headers</span></>}
        description="Audit HTTP response headers across your internet-facing estate and close configuration gaps."
        actions={
          <Button variant="primary" size="md" onClick={() => toast({ title: 'Header scan started', description: 'Auditing 96 assets across 3 regions.', tone: 'accent' })}>
            <ShieldCheck size={13} /> Run scan
          </Button>
        }
      />

      <StatStrip
        items={[
          { label: 'Assets scanned', value: '96', hint: 'internet-facing' },
          { label: 'Failing headers', value: '2', hint: 'HSTS · Permissions-Policy', tone: 'text-critical' },
          { label: 'Weak headers', value: '2', hint: 'CSP · Referrer-Policy', tone: 'text-warning' },
          { label: 'Compliance', value: '78%', hint: '+6% vs last scan', tone: 'text-success' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-2.5">
            <div className="flex items-center gap-1">
              {(['All', 'Fail', 'Weak', 'Pass'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors',
                    filter === f ? 'bg-white/[0.07] text-primary' : 'text-secondary hover:text-primary',
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="text-[10px] text-secondary/60">{rows.length} headers</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {rows.map((h) => (
              <div key={h.header} className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02]">
                <span className={cn('mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border',
                  h.tone === 'critical' && 'border-critical/20 bg-critical/10 text-critical',
                  h.tone === 'warning' && 'border-warning/20 bg-warning/10 text-warning',
                  h.tone === 'success' && 'border-success/20 bg-success/10 text-success',
                )}>
                  {h.status === 'Pass' ? <Check size={13} /> : <TriangleAlert size={13} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11.5px] text-primary">{h.header}</span>
                    <Badge tone={h.tone} className="capitalize">{h.status}</Badge>
                  </div>
                  <p className="mt-0.5 text-[10.5px] text-secondary">{h.detail}</p>
                </div>
                {h.status !== 'Pass' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast({ title: 'Fix applied to fleet', description: `${h.header} configuration updated.`, tone: 'success' })}
                  >
                    Fix <Wrench size={11} />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel className="p-5">
            <PanelHeader title="Compliance by asset" subtitle="Header score distribution" icon={<Server size={13} />} />
            <div className="mt-4 space-y-3">
              {assetCompliance.map((a) => (
                <div key={a.asset}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-primary">{a.asset}</span>
                    <span className="argus-mono text-[10.5px] text-secondary">{a.score}%</span>
                  </div>
                  <Progress value={a.score} tone={a.tone} height={4} />
                  <p className="mt-1 text-[9.5px] text-secondary/70">
                    {a.findings === 0 ? 'No issues detected' : `${a.findings} header finding${a.findings > 1 ? 's' : ''}`}
                  </p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-5">
            <PanelHeader title="Recommended policy" subtitle="Generated from current gaps" icon={<Lock size={13} />} />
            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.06] bg-[#070C15] p-3 font-mono text-[9.5px] leading-relaxed text-secondary">
{`Strict-Transport-Security:
  max-age=63072000
  includeSubDomains; preload

Content-Security-Policy:
  default-src 'self'
  script-src 'self' 'nonce-{random}'
  object-src 'none'
  frame-ancestors 'none'`}
            </pre>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
              onClick={() => toast({ title: 'Policy copied', description: 'Paste into your edge configuration.', tone: 'accent' })}
            >
              Copy policy
            </Button>
          </Panel>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------- Incidents --------------------------------- */

type Incident = (typeof incidents)[number]

const columns = [
  { key: 'Investigating', label: 'Investigating', tone: 'critical' as const },
  { key: 'Contained', label: 'Contained', tone: 'warning' as const },
  { key: 'Monitoring', label: 'Monitoring', tone: 'accent' as const },
]

export function Incidents() {
  const toast = useToast()
  const [active, setActive] = useState<Incident | null>(null)

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="critical" dot>14 open</Badge>}
        eyebrow="Security Operations"
        title={<>Incident <span className="text-gradient-accent">response</span></>}
        description="Coordinate containment, investigation, and recovery across every active incident."
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => toast({ title: 'Runbook opened', description: 'Ransomware containment v3.2', tone: 'accent' })}>
              <Layers size={13} /> Runbooks
            </Button>
            <Button variant="primary" size="md" onClick={() => toast({ title: 'Incident draft created', description: 'New incident assigned to your queue.', tone: 'warning' })}>
              <Siren size={13} /> Declare incident
            </Button>
          </>
        }
      />

      <StatStrip
        items={[
          { label: 'Open incidents', value: '14', hint: '4 critical · 6 high' },
          { label: 'MTTD', value: '4m 12s', hint: '−18% this month', tone: 'text-success' },
          { label: 'MTTR', value: '22m', hint: '−9% this month', tone: 'text-success' },
          { label: 'Auto-contained', value: '68%', hint: '+12% this month', tone: 'text-accent' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {columns.map((col, ci) => {
          const items = incidents.filter((i) => i.status === col.key)
          return (
            <motion.div
              key={col.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.06 }}
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={cn('h-1.5 w-1.5 rounded-full',
                    col.tone === 'critical' && 'bg-critical',
                    col.tone === 'warning' && 'bg-warning',
                    col.tone === 'accent' && 'bg-accent',
                  )} />
                  <span className="text-[11.5px] font-medium text-primary">{col.label}</span>
                  <span className="argus-mono rounded bg-white/[0.05] px-1.5 py-px text-[9.5px] text-secondary">{items.length}</span>
                </div>
                <button className="text-secondary transition-colors hover:text-primary" aria-label="Add incident">
                  <CircleDot size={13} />
                </button>
              </div>

              <div className="space-y-2.5">
                {items.map((i) => (
                  <button
                    key={i.id}
                    onClick={() => setActive(i)}
                    className="group w-full rounded-xl border border-white/[0.06] bg-[#0B1220]/70 p-3.5 text-left transition-all hover:border-white/[0.13] hover:bg-[#0D1626]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-secondary">{i.id}</span>
                      <Badge tone={severityTone(i.severity)} className="capitalize">{i.severity}</Badge>
                    </div>
                    <p className="mt-2 text-[12.5px] font-medium leading-snug text-primary">{i.title}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-2.5">
                      <span className="flex items-center gap-1.5 text-[10px] text-secondary">
                        <User size={10} /> {i.owner}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-secondary/70">
                        <Clock3 size={10} /> {i.updated}
                      </span>
                    </div>
                  </button>
                ))}

                {items.length === 0 && (
                  <div className="rounded-xl border border-dashed border-white/[0.08] px-3 py-8 text-center">
                    <ShieldCheck size={18} className="mx-auto text-success/60" />
                    <p className="mt-2 text-[11px] text-secondary">No incidents in this stage</p>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        title={active ? `${active.id} · ${active.title}` : ''}
        description={active ? `Owner ${active.owner} · updated ${active.updated}` : ''}
        width="max-w-2xl"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setActive(null)}>Close</Button>
            <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Timeline exported', tone: 'accent' })}>
              Export timeline
            </Button>
            <Button variant="primary" size="sm" onClick={() => { toast({ title: 'Status updated', description: 'Incident moved to Monitoring.', tone: 'success' }); setActive(null) }}>
              Move to monitoring
            </Button>
          </>
        }
      >
        {active && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Severity', value: active.severity },
                { label: 'Status', value: active.status },
                { label: 'Owner', value: active.owner },
                { label: 'SLA', value: '38m left' },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                  <p className="text-[9px] uppercase tracking-wider text-secondary">{s.label}</p>
                  <p className="mt-1 text-[11.5px] text-primary">{s.value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="argus-label text-[9.5px]">Response timeline</p>
              <ol className="mt-2.5 space-y-3">
                {[
                  { t: '14:32', e: 'Detection triggered by ARGUS Graph correlation', tone: 'critical' as const },
                  { t: '14:34', e: 'Incident auto-created and analyst paged', tone: 'warning' as const },
                  { t: '14:41', e: 'Session token revoked, host isolated via EDR', tone: 'accent' as const },
                  { t: '15:02', e: 'Containment verified; investigation continuing', tone: 'success' as const },
                ].map((s) => (
                  <li key={s.t} className="flex items-start gap-2.5">
                    <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                      s.tone === 'critical' && 'bg-critical',
                      s.tone === 'warning' && 'bg-warning',
                      s.tone === 'accent' && 'bg-accent',
                      s.tone === 'success' && 'bg-success',
                    )} />
                    <div>
                      <p className="text-[11.5px] text-primary">{s.e}</p>
                      <p className="font-mono text-[9.5px] text-secondary/70">{s.t} today</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

/* ----------------------------------- Assets ---------------------------------- */

const assetIcon = (type: string) => {
  if (type.includes('Firewall') || type.includes('balancer')) return Network
  if (type.includes('Endpoint')) return MonitorSmartphone
  if (type.includes('File') || type.includes('server')) return HardDrive
  if (type.includes('Appliance')) return Server
  return Cpu
}

export function Assets() {
  const toast = useToast()
  const [query, setQuery] = useState('')
  const [env, setEnv] = useState<'All' | string>('All')
  const [selected, setSelected] = useState(assetInventory[0])

  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return assetInventory.filter((a) => (env === 'All' || a.env === env) && (a.name.toLowerCase().includes(q) || a.ip.toLowerCase().includes(q)))
  }, [query, env])

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="accent">Inventory</Badge>}
        eyebrow="Security Operations"
        title={<>Asset <span className="text-gradient-accent">inventory</span></>}
        description="Unified view of every monitored asset, its exposure, and its risk posture."
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => toast({ title: 'Discovery sweep queued', description: 'Cloud + endpoint + network connectors.', tone: 'accent' })}>
              <RadarIcon /> Discover
            </Button>
            <Button variant="primary" size="md" onClick={() => toast({ title: 'Asset exported', description: '12,847 rows · CSV', tone: 'success' })}>
              <ArrowRight size={13} /> Export
            </Button>
          </>
        }
      />

      <StatStrip
        items={[
          { label: 'Monitored assets', value: '12,847', hint: '+4.2% this month' },
          { label: 'Coverage', value: '98.2%', hint: 'agent + network', tone: 'text-success' },
          { label: 'Critical risk', value: '37', hint: 'need attention', tone: 'text-critical' },
          { label: 'Unmanaged', value: '4', hint: 'shadow IT candidates', tone: 'text-warning' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="flex flex-col gap-2 border-b border-white/[0.06] p-4 sm:flex-row">
            <div className="flex-1">
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by hostname or IP..." icon={<Search size={14} />} />
            </div>
            <Select
              ariaLabel="Filter environment"
              value={env}
              onChange={setEnv}
              className="sm:w-[160px]"
              options={[
                { value: 'All', label: 'All environments' },
                { value: 'Production', label: 'Production' },
                { value: 'Corporate', label: 'Corporate' },
                { value: 'Staging', label: 'Staging' },
              ]}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px]">
              <thead>
                <tr className="border-y border-white/[0.06] bg-white/[0.015]">
                  {['Asset', 'Type', 'Env', 'Exposure', 'Risk'].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => {
                  const Icon = assetIcon(a.type)
                  const active = selected.name === a.name
                  return (
                    <tr
                      key={a.name}
                      onClick={() => setSelected(a)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelected(a)
                        }
                      }}
                      className={cn('cursor-pointer border-b border-white/[0.04] transition-colors last:border-0', active ? 'bg-accent/[0.05]' : 'hover:bg-white/[0.025]')}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className={cn('grid h-7 w-7 place-items-center rounded-md border', active ? 'border-accent/25 bg-accent/10 text-accent' : 'border-white/[0.07] bg-white/[0.03] text-secondary')}>
                            <Icon size={12} />
                          </span>
                          <div>
                            <p className="text-[11.5px] font-medium text-primary">{a.name}</p>
                            <p className="font-mono text-[9.5px] text-secondary/70">{a.ip}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-secondary">{a.type}</td>
                      <td className="px-4 py-3">
                        <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-px text-[9.5px] text-secondary">{a.env}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn('text-[10.5px]',
                          a.exposure === 'Internet' ? 'text-critical' : a.exposure === 'Partner' ? 'text-warning' : 'text-secondary',
                        )}>{a.exposure}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="argus-mono text-[11px] text-primary">{a.risk}</span>
                          <div className="w-14"><Progress value={a.risk} tone={severityTone(a.risk > 80 ? 'high' : a.risk > 60 ? 'medium' : 'low')} height={3} /></div>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {rows.length === 0 && (
            <EmptyState icon={<Boxes size={20} />} title="No assets found" description="Adjust the search or environment filter." />
          )}
        </Panel>

        <div className="xl:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div key={selected.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Panel className="p-5 xl:sticky xl:top-20">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="argus-label text-[9px]">Selected asset</p>
                    <h3 className="mt-1 text-[15px] font-semibold text-primary">{selected.name}</h3>
                    <p className="font-mono text-[10.5px] text-secondary">{selected.ip}</p>
                  </div>
                  <Badge tone={severityTone(selected.risk > 80 ? 'high' : 'medium')}>{selected.exposure}</Badge>
                </div>

                <div className="mt-4 flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="relative grid h-16 w-16 place-items-center">
                    <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
                      <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(132,147,168,0.14)" strokeWidth="3" />
                      <motion.circle
                        cx="22" cy="22" r="19" fill="none" stroke="#35D5F2" strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 19}
                        initial={{ strokeDashoffset: 2 * Math.PI * 19 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 19 * (1 - selected.risk / 100) }}
                        transition={{ duration: 0.9 }}
                      />
                    </svg>
                    <span className="argus-mono text-[14px] font-semibold text-primary">{selected.risk}</span>
                  </div>
                  <div>
                    <p className="text-[11px] text-secondary">Risk score</p>
                    <p className="text-[12px] text-primary">{selected.risk > 80 ? 'High exposure' : selected.risk > 60 ? 'Moderate' : 'Low'}</p>
                    <p className="mt-0.5 text-[9.5px] text-secondary/70">{selected.owner} · {selected.country}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { label: 'Type', value: selected.type },
                    { label: 'Environment', value: selected.env },
                    { label: 'Owner', value: selected.owner },
                    { label: 'Country', value: selected.country },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                      <p className="text-[9px] uppercase tracking-wider text-secondary">{s.label}</p>
                      <p className="mt-0.5 text-[11px] text-primary">{s.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <p className="argus-label text-[9px]">Open findings</p>
                  <ul className="mt-2 space-y-1.5">
                    {[
                      { t: 'CVE-2024-3400', s: 'Critical' },
                      { t: 'CVE-2024-6387', s: 'High' },
                      { t: 'TLS 1.0 enabled', s: 'Medium' },
                    ].map((f) => (
                      <li key={f.t} className="flex items-center gap-2 rounded-md border border-white/[0.05] bg-white/[0.02] px-2 py-1.5">
                        <span className="font-mono text-[10px] text-primary">{f.t}</span>
                        <span className="ml-auto"><Badge tone={severityTone(f.s)} className="capitalize">{f.s}</Badge></span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="primary" size="sm" className="flex-1" onClick={() => toast({ title: 'Scan queued', description: `${selected.name} will be scanned in ~30s.`, tone: 'accent' })}>
                    <ShieldAlert size={12} /> Scan now
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Owner notified', description: `${selected.owner} paged via Slack.`, tone: 'success' })}>
                    Notify
                  </Button>
                </div>
              </Panel>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function RadarIcon() {
  return <Globe2 size={13} />
}