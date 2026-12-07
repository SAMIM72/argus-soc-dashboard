import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDot,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  Fingerprint,
  Gauge,
  KeyRound,
  Layers,
  Mail,
  Plus,
  Search,
  Shield,
  ShieldCheck,
  Slack,
  Sparkles,
  Terminal,
  User,
  Webhook,
  Zap,
} from 'lucide-react'
import { activityLogs, reports } from '@/data/mock'
import {
  Badge,
  Button,
  Input,
  Panel,
  PanelHeader,
  Progress,
  Segmented,
  Select,
  Switch,
  Tooltip,
  useToast,
} from '@/components/ui'
import { PageHeader, StatStrip } from '@/components/layout/PageHeader'
import { cn } from '@/lib/utils'

/* ---------------------------------- Reports ---------------------------------- */

const reportIcons = [FileText, ShieldCheck, Gauge, Cloud, Terminal]

export function Reports() {
  const toast = useToast()
  const [schedules, setSchedules] = useState([true, true, false, false])

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="success">Reporting</Badge>}
        eyebrow="Reporting"
        title={<>Security <span className="text-gradient-accent">reports</span></>}
        description="Board-ready intelligence, generated from live telemetry and delivered on your schedule."
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => toast({ title: 'Schedule created', description: 'Monthly executive brief will be delivered on the 1st.', tone: 'success' })}>
              <CalendarClock size={13} /> Schedule
            </Button>
            <Button variant="primary" size="md" onClick={() => toast({ title: 'Report generation started', description: 'Executive Security Briefing · PDF', tone: 'accent' })}>
              <Sparkles size={13} /> Generate report
            </Button>
          </>
        }
      />

      <StatStrip
        items={[
          { label: 'Reports this quarter', value: '24', hint: '+6 vs last quarter' },
          { label: 'Scheduled', value: '4', hint: 'next: Nov 30' },
          { label: 'Avg generation', value: '18s', hint: 'p95 · 34s', tone: 'text-accent' },
          { label: 'Recipients', value: '38', hint: 'across 6 teams' },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {reports.map((r, i) => {
          const Icon = reportIcons[i % reportIcons.length]
          return (
            <motion.div key={r.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Panel hover className="group flex h-full flex-col p-4">
                <div className="flex items-start justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-accent">
                    <Icon size={15} />
                  </span>
                  <Badge tone={r.status === 'Ready' ? 'success' : r.status === 'Draft' ? 'warning' : 'muted'}>{r.status}</Badge>
                </div>
                <h3 className="mt-3 text-[12.5px] font-medium leading-snug text-primary">{r.name}</h3>
                <p className="mt-1 text-[10.5px] text-secondary">{r.type}</p>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-2.5">
                  <span className="text-[9.5px] text-secondary/70">{r.updated}</span>
                  <span className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <Tooltip label="Download">
                      <Button variant="ghost" size="icon" aria-label="Download" className="h-6 w-6" onClick={() => toast({ title: 'Download started', description: r.name, tone: 'accent' })}>
                        <Download size={11} />
                      </Button>
                    </Tooltip>
                    <Button variant="ghost" size="icon" aria-label="Share" className="h-6 w-6" onClick={() => toast({ title: 'Share link copied', tone: 'success' })}>
                      <Copy size={11} />
                    </Button>
                  </span>
                </div>
              </Panel>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <PanelHeader title="Automated schedules" subtitle="Recurring delivery rules" icon={<CalendarClock size={13} />} />
          <ul className="mt-3 divide-y divide-white/[0.04]">
            {[
              { name: 'Executive Security Briefing', cadence: 'Monthly · 1st, 08:00', channel: 'Email + Slack' },
              { name: 'Vulnerability Management Review', cadence: 'Weekly · Monday, 09:00', channel: 'Email' },
              { name: 'SOC Metrics Digest', cadence: 'Weekly · Friday, 17:00', channel: 'Slack' },
              { name: 'Board Risk Summary', cadence: 'Quarterly', channel: 'PDF + Email' },
            ].map((s, i) => (
              <li key={s.name} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11.5px] text-primary">{s.name}</p>
                  <p className="text-[9.5px] text-secondary/70">{s.cadence} · {s.channel}</p>
                </div>
                <Switch
                  checked={schedules[i]}
                  onChange={(v) => setSchedules((prev) => prev.map((p, idx) => (idx === i ? v : p)))}
                  label={`Toggle ${s.name}`}
                />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-5">
          <PanelHeader title="Delivery channels" subtitle="Where reports land" icon={<Webhook size={13} />} />
          <div className="mt-3 space-y-2.5">
            {[
              { icon: Mail, name: 'Email', detail: 'security-leads@acme.com', status: 'Verified', tone: 'success' as const },
              { icon: Slack, name: 'Slack', detail: '#sec-intel', status: 'Connected', tone: 'success' as const },
              { icon: Webhook, name: 'Webhook', detail: 'POST /hooks/reports', status: 'Configured', tone: 'accent' as const },
              { icon: Database, name: 'S3 archive', detail: 's3://acme-sec-reports', status: 'Connected', tone: 'success' as const },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-md border border-white/[0.07] bg-white/[0.03] text-secondary">
                  <c.icon size={14} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] text-primary">{c.name}</p>
                  <p className="truncate font-mono text-[9.5px] text-secondary/70">{c.detail}</p>
                </div>
                <Badge tone={c.tone}>{c.status}</Badge>
              </div>
            ))}
          </div>
          <Button variant="secondary" size="sm" className="mt-3 w-full" onClick={() => toast({ title: 'Channel added', description: 'Configure the webhook endpoint to continue.', tone: 'accent' })}>
            <Plus size={12} /> Add channel
          </Button>
        </Panel>
      </div>
    </div>
  )
}

/* -------------------------------- Activity logs ------------------------------- */

export function ActivityLogs() {
  const [query, setQuery] = useState('')
  const [actor, setActor] = useState('All')
  const toast = useToast()

  const actors = useMemo(() => Array.from(new Set(activityLogs.map((l) => l.actor))), [])
  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return activityLogs.filter(
      (l) =>
        (actor === 'All' || l.actor === actor) &&
        (l.action.toLowerCase().includes(q) ||
          l.target.toLowerCase().includes(q) ||
          l.actor.toLowerCase().includes(q)),
    )
  }, [query, actor])

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="accent" dot>Live</Badge>}
        eyebrow="Reporting"
        title={<>Activity <span className="text-gradient-accent">logs</span></>}
        description="Immutable audit trail of analyst and automated actions across the platform."
        actions={
          <Button variant="secondary" size="md" onClick={() => toast({ title: 'Export queued', description: `${rows.length} events · JSONL`, tone: 'accent' })}>
            <Download size={13} /> Export
          </Button>
        }
      />

      <Panel className="overflow-hidden">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] p-4 sm:flex-row">
          <div className="flex-1">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search actions, actors, or targets..." icon={<Search size={14} />} />
          </div>
          <Select
            ariaLabel="Filter actor"
            value={actor}
            onChange={setActor}
            className="sm:w-[190px]"
            options={[{ value: 'All', label: 'All actors' }, ...actors.map((a) => ({ value: a, label: a }))]}
          />
        </div>

        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2">
          <span className="text-[10.5px] text-secondary">
            <span className="argus-mono text-primary">{rows.length}</span> events
            <span className="mx-1.5 text-secondary/40">·</span>
            retained 365 days
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" /> streaming
          </span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {rows.map((l, i) => (
            <motion.div
              key={l.time + l.action}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02]"
            >
              <span className="argus-mono mt-0.5 w-[58px] shrink-0 text-[10px] text-secondary/70">{l.time}</span>
              <span
                className={cn(
                  'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border',
                  l.tone === 'critical' && 'border-critical/20 bg-critical/10 text-critical',
                  l.tone === 'accent' && 'border-accent/20 bg-accent/10 text-accent',
                  l.tone === 'warning' && 'border-warning/20 bg-warning/10 text-warning',
                  l.tone === 'success' && 'border-success/20 bg-success/10 text-success',
                  l.tone === 'iris' && 'border-iris/20 bg-iris/10 text-iris',
                )}
              >
                {l.actor.includes('Core') || l.actor.includes('Engine') || l.actor.includes('Gateway') || l.actor.includes('Policy') ? (
                  <Zap size={11} />
                ) : (
                  <User size={11} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span className="text-[11.5px] font-medium text-primary">{l.actor}</span>
                  <span className="text-[11.5px] text-secondary">{l.action}</span>
                </div>
                <p className="mt-0.5 font-mono text-[9.5px] text-secondary/60">target: {l.target}</p>
              </div>
              <ChevronRight size={12} className="mt-1 text-secondary/30 transition-colors group-hover:text-secondary" />
            </motion.div>
          ))}
        </div>

        {rows.length === 0 && (
          <div className="px-4 py-14 text-center">
            <Activity size={20} className="mx-auto text-secondary/50" />
            <p className="mt-2 text-[12px] text-primary">No events match this filter</p>
          </div>
        )}
      </Panel>
    </div>
  )
}

/* ---------------------------------- Settings --------------------------------- */

const tabs = [
  { value: 'general', label: 'General' },
  { value: 'detection', label: 'Detection' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'integrations', label: 'Integrations' },
] as const

type Tab = (typeof tabs)[number]['value']

const integrations = [
  { name: 'Okta', detail: 'SSO · 4,812 identities', icon: KeyRound, connected: true },
  { name: 'CrowdStrike', detail: 'EDR · 3,204 endpoints', icon: Shield, connected: true },
  { name: 'AWS', detail: 'CloudTrail · 42 accounts', icon: Cloud, connected: true },
  { name: 'Slack', detail: '#sec-intel · 12 channels', icon: Slack, connected: true },
  { name: 'MISP', detail: 'Threat feed · 12.4k indicators', icon: Fingerprint, connected: false },
  { name: 'PagerDuty', detail: 'On-call routing', icon: Bell, connected: false },
]

export function Settings() {
  const toast = useToast()
  const [tab, setTab] = useState<Tab>('general')
  const [autoContain, setAutoContain] = useState(true)
  const [mlDetections, setMlDetections] = useState(true)
  const [email, setEmail] = useState(true)
  const [slack, setSlack] = useState(true)
  const [pager, setPager] = useState(false)
  const [sensitivity, setSensitivity] = useState<'low' | 'balanced' | 'high'>('balanced')

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="muted">System</Badge>}
        eyebrow="System"
        title={<>Workspace <span className="text-gradient-accent">settings</span></>}
        description="Configure detection policy, notification routing, and connected integrations."
        actions={
          <Button variant="primary" size="md" onClick={() => toast({ title: 'Settings saved', description: 'Policy changes are now live across the workspace.', tone: 'success' })}>
            <Check size={13} /> Save changes
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Panel className="p-2 lg:sticky lg:top-20">
            <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {tabs.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTab(t.value)}
                  className={cn(
                    'relative whitespace-nowrap rounded-lg px-3 py-2 text-left text-[12px] font-medium transition-colors',
                    tab === t.value ? 'text-primary' : 'text-secondary hover:text-primary',
                  )}
                >
                  {tab === t.value && (
                    <motion.span
                      layoutId="settings-tab"
                      className="absolute inset-0 rounded-lg border border-accent/15 bg-accent/[0.08]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </nav>
          </Panel>
        </div>

        <div className="space-y-4 lg:col-span-9">
          {tab === 'general' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <Panel className="p-5">
                <PanelHeader title="Workspace" subtitle="Identity and regional configuration" icon={<Layers size={13} />} />
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="argus-label mb-1.5 block text-[9.5px]">Workspace name</label>
                    <Input defaultValue="Acme Security Operations" />
                  </div>
                  <div>
                    <label className="argus-label mb-1.5 block text-[9.5px]">Workspace slug</label>
                    <Input defaultValue="acme-soc" icon={<span className="font-mono text-[11px]">/</span>} />
                  </div>
                  <div>
                    <label className="argus-label mb-1.5 block text-[9.5px]">Timezone</label>
                    <Select value="utc" onChange={() => {}} options={[{ value: 'utc', label: 'UTC (Coordinated Universal Time)' }, { value: 'et', label: 'America/New_York' }, { value: 'pt', label: 'Europe/London' }]} />
                  </div>
                  <div>
                    <label className="argus-label mb-1.5 block text-[9.5px]">Data retention</label>
                    <Select value="365" onChange={() => {}} options={[{ value: '90', label: '90 days' }, { value: '365', label: '365 days' }, { value: '730', label: '2 years' }]} />
                  </div>
                </div>
              </Panel>

              <Panel className="p-5">
                <PanelHeader title="Preferences" subtitle="Personal defaults for this workspace" icon={<Gauge size={13} />} />
                <div className="mt-3 divide-y divide-white/[0.04]">
                  {[
                    { label: 'Compact density', detail: 'Fit more rows on intelligence tables', value: true },
                    { label: 'Sound alerts', detail: 'Play a tone for critical detections', value: false },
                    { label: 'Reduce motion', detail: 'Minimize animation across the interface', value: false },
                  ].map((p) => (
                    <div key={p.label} className="flex items-center gap-3 py-3">
                      <div className="flex-1">
                        <p className="text-[11.5px] text-primary">{p.label}</p>
                        <p className="text-[10px] text-secondary/70">{p.detail}</p>
                      </div>
                      <Switch checked={p.value} onChange={() => {}} label={p.label} />
                    </div>
                  ))}
                </div>
              </Panel>
            </motion.div>
          )}

          {tab === 'detection' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <Panel className="p-5">
                <PanelHeader title="Detection sensitivity" subtitle="Balance signal against analyst workload" icon={<Activity size={13} />} />
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11.5px] text-primary">Alerting threshold</p>
                    <p className="mt-0.5 text-[10.5px] text-secondary">
                      {sensitivity === 'low' && 'Fewer alerts, higher confidence threshold.'}
                      {sensitivity === 'balanced' && 'Recommended balance for a 12-analyst team.'}
                      {sensitivity === 'high' && 'Catch more anomalies, expect more noise.'}
                    </p>
                  </div>
                  <Segmented
                    value={sensitivity}
                    onChange={setSensitivity}
                    options={[
                      { value: 'low', label: 'Low' },
                      { value: 'balanced', label: 'Balanced' },
                      { value: 'high', label: 'High' },
                    ]}
                  />
                </div>
                <div className="mt-4 divide-y divide-white/[0.04] border-t border-white/[0.05]">
                  {[
                    { label: 'Automatic containment', detail: 'Isolate hosts on confirmed C2 beaconing', value: autoContain, set: setAutoContain },
                    { label: 'ML anomaly detection', detail: 'Behavioral models for identity and network', value: mlDetections, set: setMlDetections },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center gap-3 py-3">
                      <div className="flex-1">
                        <p className="text-[11.5px] text-primary">{r.label}</p>
                        <p className="text-[10px] text-secondary/70">{r.detail}</p>
                      </div>
                      <Switch checked={r.value} onChange={r.set} label={r.label} />
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel className="p-5">
                <PanelHeader title="Detection models" subtitle="Deployed analytics and their health" icon={<Sparkles size={13} />} />
                <div className="mt-4 space-y-3">
                  {[
                    { name: 'Identity impossible travel', version: 'v4.1', score: 94, status: 'Healthy' },
                    { name: 'C2 beacon detection', version: 'v2.7', score: 88, status: 'Healthy' },
                    { name: 'Data exfiltration volume', version: 'v1.9', score: 76, status: 'Tuning' },
                    { name: 'Cloud misconfiguration', version: 'v3.2', score: 91, status: 'Healthy' },
                  ].map((m) => (
                    <div key={m.name} className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-[11.5px] text-primary">{m.name}</span>
                          <span className="rounded border border-white/10 px-1 font-mono text-[9px] text-secondary">{m.version}</span>
                        </div>
                        <div className="mt-1.5 max-w-[260px]"><Progress value={m.score} tone={m.score > 85 ? 'success' : 'warning'} height={3} /></div>
                      </div>
                      <span className="argus-mono text-[10.5px] text-secondary">{m.score}%</span>
                      <Badge tone={m.status === 'Healthy' ? 'success' : 'warning'}>{m.status}</Badge>
                    </div>
                  ))}
                </div>
              </Panel>
            </motion.div>
          )}

          {tab === 'notifications' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <Panel className="p-5">
                <PanelHeader title="Channels" subtitle="Where critical alerts are delivered" icon={<Bell size={13} />} />
                <div className="mt-3 divide-y divide-white/[0.04]">
                  {[
                    { label: 'Email', detail: 'security-oncall@acme.com', icon: Mail, value: email, set: setEmail },
                    { label: 'Slack', detail: '#sec-alerts · #sec-intel', icon: Slack, value: slack, set: setSlack },
                    { label: 'PagerDuty', detail: 'SOC L2 on-call rotation', icon: Bell, value: pager, set: setPager },
                  ].map((c) => (
                    <div key={c.label} className="flex items-center gap-3 py-3">
                      <span className="grid h-8 w-8 place-items-center rounded-md border border-white/[0.07] bg-white/[0.03] text-secondary"><c.icon size={14} /></span>
                      <div className="flex-1">
                        <p className="text-[11.5px] text-primary">{c.label}</p>
                        <p className="text-[10px] text-secondary/70">{c.detail}</p>
                      </div>
                      <Switch checked={c.value} onChange={c.set} label={c.label} />
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel className="p-5">
                <PanelHeader title="Routing rules" subtitle="Evaluated top to bottom" icon={<Zap size={13} />} action={<Button variant="ghost" size="sm" onClick={() => toast({ title: 'Rule builder', description: 'Rule authoring is simulated in this demo.', tone: 'accent' })}><Plus size={11} /> Add rule</Button>} />
                <div className="mt-3 space-y-2">
                  {[
                    { when: 'Severity = Critical', then: 'PagerDuty + Slack', tone: 'critical' as const },
                    { when: 'Category = Identity', then: '#sec-identity', tone: 'warning' as const },
                    { when: 'Confidence > 90%', then: 'Auto-contain + page', tone: 'accent' as const },
                  ].map((r) => (
                    <div key={r.when} className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                      <CircleDot size={11} className={r.tone === 'critical' ? 'text-critical' : r.tone === 'warning' ? 'text-warning' : 'text-accent'} />
                      <span className="font-mono text-[10.5px] text-primary">{r.when}</span>
                      <ArrowRight size={10} className="text-secondary/50" />
                      <span className="text-[10.5px] text-secondary">{r.then}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </motion.div>
          )}

          {tab === 'integrations' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Panel className="p-5">
                <PanelHeader title="Connected sources" subtitle="Data flowing into ARGUS" icon={<Layers size={13} />} action={<Badge tone="success">4 connected</Badge>} />
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {integrations.map((i) => (
                    <div key={i.name} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                      <div className="flex items-start gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-md border border-white/[0.07] bg-white/[0.03] text-secondary"><i.icon size={14} /></span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-medium text-primary">{i.name}</p>
                          <p className="truncate text-[10px] text-secondary/70">{i.detail}</p>
                        </div>
                        <Badge tone={i.connected ? 'success' : 'muted'} dot={i.connected}>{i.connected ? 'Connected' : 'Not connected'}</Badge>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button
                          variant={i.connected ? 'ghost' : 'primary'}
                          size="sm"
                          className="flex-1"
                          onClick={() => toast({ title: i.connected ? 'Sync queued' : 'Connection started', description: `${i.name} ${i.connected ? 'will re-sync in 60s.' : 'OAuth flow opened.'}`, tone: i.connected ? 'accent' : 'success' })}
                        >
                          {i.connected ? 'Sync now' : 'Connect'}
                        </Button>
                        {i.connected && (
                          <Button variant="ghost" size="sm" onClick={() => toast({ title: 'Integration settings', description: `${i.name} credentials are managed securely.`, tone: 'muted' })}>
                            Configure
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

/* --------------------------------- Documentation ------------------------------ */

const docsNav = [
  { id: 'start', label: 'Getting started', icon: BookOpen },
  { id: 'api', label: 'API reference', icon: Code2 },
  { id: 'detections', label: 'Writing detections', icon: ShieldCheck },
  { id: 'integrations', label: 'Integrations', icon: Layers },
  { id: 'shortcuts', label: 'Keyboard shortcuts', icon: Terminal },
]

const snippet = `curl -X POST https://api.argus.dev/v1/investigate \\
  -H "Authorization: Bearer $ARGUS_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "indicator": "185.244.25.171",
    "context": "incident",
    "correlate": true
  }'`

export function Docs() {
  const toast = useToast()
  const [section, setSection] = useState('start')
  const [query, setQuery] = useState('')

  const filtered = docsNav.filter((d) => d.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<Badge tone="iris">System</Badge>}
        eyebrow="System"
        title={<>Documentation</>}
        description="Everything you need to operate ARGUS: workflows, APIs, detections, and integrations."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Panel className="p-3 lg:sticky lg:top-20">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search docs..." icon={<Search size={13} />} className="h-9" />
            <nav className="mt-2 space-y-0.5">
              {filtered.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSection(d.id)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11.5px] transition-colors',
                    section === d.id ? 'bg-accent/[0.08] text-primary' : 'text-secondary hover:bg-white/[0.03] hover:text-primary',
                  )}
                >
                  <d.icon size={13} className={section === d.id ? 'text-accent' : ''} />
                  {d.label}
                </button>
              ))}
            </nav>
          </Panel>
        </div>

        <div className="space-y-4 lg:col-span-9">
          {section === 'start' && (
            <Panel className="p-5">
              <p className="argus-label text-[9.5px]">Getting started</p>
              <h3 className="mt-1.5 text-[18px] font-semibold text-primary">Your first investigation in 60 seconds</h3>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-secondary">
                ARGUS unifies identity, endpoint, cloud, and network telemetry into a single
                investigation graph. Start with an indicator, a host, or an identity.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { n: '01', t: 'Connect sources', d: 'Add Okta, EDR, cloud, and network connectors under Integrations.' },
                  { n: '02', t: 'Investigate', d: 'Paste an IP, domain, or hash into the command palette and pivot.' },
                  { n: '03', t: 'Respond', d: 'Contain hosts, file takedowns, and open incidents from any panel.' },
                ].map((s) => (
                  <div key={s.n} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <span className="argus-mono text-[10px] text-accent">{s.n}</span>
                    <p className="mt-1.5 text-[12px] font-medium text-primary">{s.t}</p>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-secondary">{s.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="primary" size="sm"><Zap size={12} /> Start investigating</Button>
                <Button variant="secondary" size="sm" onClick={() => setSection('api')}><Code2 size={12} /> Read API reference</Button>
              </div>
            </Panel>
          )}

          {section === 'api' && (
            <Panel className="overflow-hidden">
              <PanelHeader title="Investigation API" subtitle="POST /v1/investigate · REST · JSON" icon={<Code2 size={13} />} action={<Button variant="ghost" size="sm" onClick={() => { navigator.clipboard?.writeText(snippet); toast({ title: 'Snippet copied', tone: 'accent' }) }}><Copy size={11} /> Copy</Button>} />
              <pre className="mt-3 overflow-x-auto border-y border-white/[0.06] bg-[#070C15] p-4 font-mono text-[11px] leading-relaxed text-secondary">
                <code>{snippet}</code>
              </pre>
              <div className="p-4">
                <p className="argus-label mb-2 text-[9px]">Response</p>
                <pre className="overflow-x-auto rounded-lg border border-white/[0.06] bg-[#070C15] p-3 font-mono text-[10.5px] leading-relaxed text-secondary">
{`{
  "indicator": "185.244.25.171",
  "risk_score": 92,
  "verdict": "malicious",
  "asn": "AS60729",
  "related": ["acme-secure[.]com", "Cobalt Strike 4.9"],
  "confidence": 0.98
}`}
                </pre>
              </div>
            </Panel>
          )}

          {section === 'detections' && (
            <Panel className="p-5">
              <PanelHeader title="Writing detections" subtitle="ARGUS detection language (ADL)" icon={<ShieldCheck size={13} />} />
              <p className="mt-3 text-[12px] leading-relaxed text-secondary">
                Detections are declarative rules evaluated against the unified event stream. Use
                Sigma-compatible syntax and version every rule.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.06] bg-[#070C15] p-3 font-mono text-[10.5px] leading-relaxed text-secondary">
{`title: Impossible travel for privileged identity
id: 8f2a1c9e-argus
status: stable
logsource:
  product: okta
  service: authentication
detection:
  selection:
    outcome.result: SUCCESS
    geo.distance_km|gt: 800
    time.window|lte: 30m
  condition: selection
level: critical`}
              </pre>
              <div className="mt-3 flex gap-2">
                <Button variant="secondary" size="sm"><Terminal size={12} /> Test in sandbox</Button>
                <Button variant="primary" size="sm"><Plus size={12} /> New detection</Button>
              </div>
            </Panel>
          )}

          {section === 'integrations' && (
            <Panel className="p-5">
              <PanelHeader title="Integration guides" subtitle="Step-by-step connector setup" icon={<Layers size={13} />} />
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  { name: 'Okta System Log', detail: 'SCIM + event hooks', icon: KeyRound },
                  { name: 'CrowdStrike Falcon', detail: 'Streaming API', icon: Shield },
                  { name: 'AWS CloudTrail', detail: 'S3 + EventBridge', icon: Cloud },
                  { name: 'Slack', detail: 'Alerts + actions', icon: Slack },
                  { name: 'Microsoft 365', detail: 'Graph API', icon: Mail },
                  { name: 'Custom webhook', detail: 'Generic JSON', icon: Webhook },
                ].map((i) => (
                  <button key={i.name} onClick={() => toast({ title: `${i.name} guide opened`, tone: 'accent' })} className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-left transition-colors hover:border-accent/25 hover:bg-white/[0.04]">
                    <i.icon size={14} className="text-secondary" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] text-primary">{i.name}</span>
                      <span className="block text-[9.5px] text-secondary/70">{i.detail}</span>
                    </span>
                    <ChevronRight size={12} className="text-secondary/40" />
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {section === 'shortcuts' && (
            <Panel className="p-5">
              <PanelHeader title="Keyboard shortcuts" subtitle="Move at the speed of thought" icon={<Terminal size={13} />} />
              <div className="mt-3 divide-y divide-white/[0.04]">
                {[
                  { label: 'Open command palette', keys: ['⌘', 'K'] },
                  { label: 'Global search', keys: ['/'] },
                  { label: 'Go to Command Center', keys: ['G', 'D'] },
                  { label: 'Go to Vulnerability Center', keys: ['G', 'V'] },
                  { label: 'Next/previous result', keys: ['↓', '↑'] },
                  { label: 'Open selected item', keys: ['↵'] },
                  { label: 'Close modal or palette', keys: ['Esc'] },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between py-2.5">
                    <span className="text-[11.5px] text-secondary">{s.label}</span>
                    <span className="flex gap-1">
                      {s.keys.map((k) => (
                        <kbd key={k} className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-primary">{k}</kbd>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </div>
    </div>
  )
}