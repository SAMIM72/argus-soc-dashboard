import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Copy,
  Crosshair,
  Fingerprint,
  Globe2,
  History,
  Loader2,
  MapPin,
  Radar,
  ScanLine,
  Search,
  Server,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wifi,
} from 'lucide-react'
import { ipHistory, ipInvestigation } from '@/data/mock'
import {
  Badge,
  Button,
  ButtonLink,
  Input,
  Panel,
  PanelHeader,
  Progress,
  Skeleton,
  Tooltip,
  useToast,
} from '@/components/ui'
import { cn } from '@/lib/utils'

const scanSteps = [
  'Resolving ASN and netblock ownership',
  'Querying 14 reputation feeds',
  'Correlating graph relationships',
  'Scoring threat confidence',
]

const examples = ['185.244.25.171', '45.155.205.12', '103.75.201.4']

function RiskGauge({ value }: { value: number }) {
  return (
    <div>
      <div className="flex items-end gap-2">
        <span className="argus-mono text-[38px] font-semibold leading-none text-primary">
          {value}
        </span>
        <span className="pb-1 text-[12px] text-secondary">/100 risk</span>
      </div>
      <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gradient-to-r from-success/70 via-warning/70 to-critical">
        <motion.span
          initial={{ left: 0 }}
          animate={{ left: `${value}%` }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-1/2 h-3.5 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[9.5px] text-secondary/70">
        <span>Clean</span>
        <span>Suspicious</span>
        <span>Malicious</span>
      </div>
    </div>
  )
}

function GeoPanel() {
  return (
    <div className="relative h-[176px] overflow-hidden rounded-xl border border-white/[0.06] bg-[#080E19]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_45%,rgba(53,213,242,0.14),transparent_58%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(132,147,168,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(132,147,168,0.07)_1px,transparent_1px)] [background-size:28px_28px] opacity-60" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 120" preserveAspectRatio="none">
        {[28, 48, 68].map((r) => (
          <circle
            key={r}
            cx="116"
            cy="54"
            r={r}
            fill="none"
            stroke="rgba(53,213,242,0.14)"
            strokeWidth="0.6"
          />
        ))}
        <line x1="116" y1="6" x2="116" y2="102" stroke="rgba(53,213,242,0.18)" strokeWidth="0.6" strokeDasharray="2 3" />
        <line x1="68" y1="54" x2="164" y2="54" stroke="rgba(53,213,242,0.18)" strokeWidth="0.6" strokeDasharray="2 3" />
        <circle cx="116" cy="54" r="2.4" fill="#35D5F2" />
        <circle cx="116" cy="54" r="6" fill="none" stroke="#35D5F2" strokeOpacity="0.5" strokeWidth="0.8" />
      </svg>
      <motion.span
        animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ x: '-50%', y: '-50%' }}
        className="absolute left-[58%] top-[45%] h-3 w-3 rounded-full border border-accent"
      />
      <div className="absolute left-3 top-3">
        <p className="font-mono text-[9.5px] text-secondary">52.3676° N</p>
        <p className="font-mono text-[9.5px] text-secondary">4.9041° E</p>
      </div>
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
        <span className="rounded border border-accent/25 bg-accent/10 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-accent">
          NL
        </span>
        <span className="text-[10.5px] text-primary">Amsterdam, Netherlands</span>
      </div>
      <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[9px] text-secondary/70">
        <Crosshair size={9} /> Approx. geolocation
      </div>
    </div>
  )
}

export function IPIntelligence() {
  const toast = useToast()
  const [query, setQuery] = useState(ipInvestigation.ip)
  const [resultIp, setResultIp] = useState(ipInvestigation.ip)
  const [status, setStatus] = useState<'idle' | 'scanning' | 'done'>('idle')
  const [step, setStep] = useState(0)
  const [showDetails, setShowDetails] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [])

  const scan = (ip: string) => {
    if (!ip.trim()) return
    setQuery(ip.trim())
    setResultIp(ip.trim())
    setStatus('scanning')
    setStep(0)
    if (timer.current) window.clearInterval(timer.current)
    let current = 0
    timer.current = window.setInterval(() => {
      current += 1
      setStep(current)
      if (current >= scanSteps.length) {
        if (timer.current) window.clearInterval(timer.current)
        setStatus('done')
        toast({
          title: 'Investigation complete',
          description: `${ip.trim()} scored 92/100 · 4 linked indicators.`,
          tone: 'critical',
        })
      }
    }, 520)
  }

  const copy = () => {
    navigator.clipboard?.writeText(ipInvestigation.ip)
    toast({ title: 'IP copied to clipboard', tone: 'accent' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Badge tone="iris">Intelligence workstation</Badge>
          <span className="text-[10.5px] text-secondary">All results simulated</span>
        </div>
        <h2 className="text-[24px] font-semibold tracking-tight text-primary sm:text-[27px]">
          Investigate any <span className="text-gradient-accent">IP address</span>
        </h2>
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-secondary">
          Correlate reputation, infrastructure, and observed behavior across 14 intelligence
          feeds in a single query.
        </p>
      </div>

      <Panel className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && scan(query)}
              placeholder="Enter an IPv4 or IPv6 address, e.g. 185.244.25.171"
              icon={<Search size={15} />}
              suffix={
                <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9.5px] text-secondary">
                  IPv4 / IPv6
                </span>
              }
              className="h-11 font-mono text-[12.5px]"
            />
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => scan(query)}
            disabled={status === 'scanning'}
            className="shrink-0"
          >
            {status === 'scanning' ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Scanning
              </>
            ) : (
              <>
                <ScanLine size={14} /> Run investigation
              </>
            )}
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] text-secondary">Recent:</span>
          {examples.map((ip) => (
            <button
              key={ip}
              onClick={() => scan(ip)}
              className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-secondary transition-colors hover:border-accent/30 hover:text-accent"
            >
              {ip}
            </button>
          ))}
          <span className="ml-auto hidden items-center gap-1.5 text-[10px] text-secondary/60 sm:flex">
            <Sparkles size={10} className="text-accent" /> 14 feeds · avg 1.4s
          </span>
        </div>
      </Panel>

      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Panel className="relative overflow-hidden p-0">
              <div className="argus-grid-bg absolute inset-0 opacity-40" />
              <div className="relative flex flex-col items-center justify-center px-6 py-20 text-center">
                <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-accent/20 bg-accent/[0.06] text-accent">
                  <Radar size={24} />
                  <motion.span
                    animate={{ scale: [1, 1.7], opacity: [0.4, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl border border-accent/30"
                  />
                </div>
                <h3 className="mt-4 text-[15px] font-medium text-primary">
                  Ready to investigate
                </h3>
                <p className="mt-1 max-w-sm text-[12px] leading-relaxed text-secondary">
                  Run a query to see reputation scoring, ASN attribution, open services, and
                  linked indicators.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {['Reputation', 'Geolocation', 'ASN', 'Open ports', 'Linked IOC'].map((t) => (
                    <Badge key={t} tone="muted">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </Panel>
          </motion.div>
        )}

        {status === 'scanning' && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Panel className="p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/20 bg-accent/[0.07] text-accent">
                  <ScanLine size={16} className="animate-pulse" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-primary">
                    Investigating <span className="font-mono">{query}</span>
                  </p>
                  <p className="text-[11px] text-secondary">
                    Step {Math.min(step + 1, scanSteps.length)} of {scanSteps.length} ·{' '}
                    {scanSteps[Math.min(step, scanSteps.length - 1)]}
                  </p>
                </div>
                <span className="argus-mono ml-auto text-[12px] text-accent">
                  {Math.round(((step + 1) / scanSteps.length) * 100)}%
                </span>
              </div>
              <Progress value={((step + 1) / scanSteps.length) * 100} className="mt-4" />

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3">
                    <Skeleton className="h-2.5 w-16" />
                    <Skeleton className="mt-2.5 h-5 w-20" />
                    <Skeleton className="mt-2 h-2 w-24" />
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2">
                {scanSteps.map((s, i) => (
                  <li key={s} className="flex items-center gap-2 text-[11.5px]">
                    {i < step ? (
                      <Check size={12} className="text-success" />
                    ) : i === step ? (
                      <Loader2 size={12} className="animate-spin text-accent" />
                    ) : (
                      <span className="h-3 w-3 rounded-full border border-white/10" />
                    )}
                    <span className={i <= step ? 'text-primary' : 'text-secondary/60'}>{s}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </motion.div>
        )}

        {status === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 xl:grid-cols-12"
          >
            <div className="space-y-4 xl:col-span-8">
              <Panel className="relative overflow-hidden p-5">
                <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-critical/10 blur-3xl" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge tone="critical" dot>
                        Malicious
                      </Badge>
                      <Badge tone="muted">Confidence 98%</Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <h3 className="argus-mono text-[26px] font-semibold tracking-tight text-primary">
                        {resultIp}
                      </h3>
                      <Tooltip label="Copy IP">
                        <Button variant="ghost" size="icon" onClick={copy} aria-label="Copy IP">
                          <Copy size={13} />
                        </Button>
                      </Tooltip>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-secondary">
                      <MapPin size={11} /> Amsterdam, Netherlands
                      <span className="text-secondary/40">·</span>
                      <Building2 size={11} /> Stark Industries Solutions B.V.
                    </p>
                  </div>
                  <div className="w-full max-w-[240px] shrink-0">
                    <RiskGauge value={ipInvestigation.risk} />
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap items-center gap-1.5">
                  {ipInvestigation.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-critical/20 bg-critical/[0.07] px-2 py-0.5 font-mono text-[10px] text-critical/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="relative mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-4">
                  {[
                    { label: 'ASN', value: ipInvestigation.asn, icon: Globe2 },
                    { label: 'Network type', value: 'Hosting / VPS', icon: Wifi },
                    { label: 'First seen', value: ipInvestigation.firstSeen, icon: History },
                    { label: 'Last seen', value: ipInvestigation.lastSeen, icon: Crosshair },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="argus-label flex items-center gap-1 text-[9px]">
                        <s.icon size={9} /> {s.label}
                      </p>
                      <p className="mt-1 truncate font-mono text-[11.5px] text-primary">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
              </Panel>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Panel className="p-4">
                  <PanelHeader title="Geolocation" subtitle="Approximate · MaxMind GeoLite2" />
                  <div className="mt-3">
                    <GeoPanel />
                  </div>
                </Panel>

                <Panel className="p-4">
                  <PanelHeader title="Open services" subtitle="Observed on last 3 scans" icon={<Server size={13} />} />
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {[
                      { port: '22', svc: 'SSH', risk: 'medium' },
                      { port: '443', svc: 'HTTPS', risk: 'low' },
                      { port: '8080', svc: 'HTTP-alt', risk: 'high' },
                      { port: '3306', svc: 'MySQL', risk: 'critical' },
                    ].map((p) => (
                      <div
                        key={p.port}
                        className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                      >
                        <div>
                          <p className="font-mono text-[11.5px] text-primary">{p.port}</p>
                          <p className="text-[9.5px] text-secondary">{p.svc}</p>
                        </div>
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            p.risk === 'critical' && 'bg-critical',
                            p.risk === 'high' && 'bg-warning',
                            p.risk === 'medium' && 'bg-accent',
                            p.risk === 'low' && 'bg-success',
                          )}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg border border-warning/15 bg-warning/[0.04] p-2.5">
                    <p className="flex items-center gap-1.5 text-[10.5px] text-warning">
                      <ShieldAlert size={11} /> MySQL exposed to the public internet
                    </p>
                  </div>
                </Panel>
              </div>

              <Panel className="p-4">
                <button
                  onClick={() => setShowDetails((v) => !v)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="flex items-center gap-2 text-[12.5px] font-medium text-primary">
                    <Terminal size={13} className="text-secondary" /> Technical details
                  </span>
                  <ChevronDown
                    size={14}
                    className={cn('text-secondary transition-transform', showDetails && 'rotate-180')}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showDetails && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#070C15] p-3 font-mono text-[10.5px] leading-relaxed text-secondary">
                        <p><span className="text-accent">ptr</span> · hosted-by.stark-industries.example</p>
                        <p><span className="text-accent">asn</span> · AS60729 · Amsterdam, NL</p>
                        <p><span className="text-accent">ja3</span> · a0e9f5c2b1d7e8f4a6c3b2d1e0f9a8b7</p>
                        <p><span className="text-accent">tls</span> · CN=cdn-update[.]net · Let's Encrypt R11</p>
                        <p><span className="text-accent">beacon</span> · 60s interval · jitter 12% · 185.244.25.171:443</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Panel>
            </div>

            <div className="space-y-4 xl:col-span-4">
              <Panel className="p-5">
                <PanelHeader title="Reputation" subtitle="Aggregated vendor verdicts" />
                <div className="mt-4 space-y-3.5">
                  {[
                    { name: 'AbuseIPDB', score: 100, tone: 'critical' as const, note: '4,812 reports' },
                    { name: 'VirusTotal', score: 94, tone: 'critical' as const, note: '41 / 72 engines' },
                    { name: 'GreyNoise', score: 88, tone: 'warning' as const, note: 'Malicious · RIOT' },
                    { name: 'AlienVault OTX', score: 76, tone: 'warning' as const, note: '18 pulses' },
                  ].map((r) => (
                    <div key={r.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-[11.5px] text-primary">{r.name}</span>
                        <span
                          className={cn(
                            'argus-mono text-[11px] font-medium',
                            r.tone === 'critical' ? 'text-critical' : 'text-warning',
                          )}
                        >
                          {r.score}%
                        </span>
                      </div>
                      <Progress value={r.score} tone={r.tone} height={4} />
                      <p className="mt-1 text-[9.5px] text-secondary/70">{r.note}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="danger"
                    size="sm"
                    className="flex-1"
                    onClick={() =>
                      toast({
                        title: 'IP added to blocklist',
                        description: 'Policy pushed to 1,284 assets.',
                        tone: 'critical',
                      })
                    }
                  >
                    <ShieldAlert size={12} /> Block IP
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() =>
                      toast({
                        title: 'Incident draft created',
                        description: 'INC-2042 assigned to your queue.',
                        tone: 'warning',
                      })
                    }
                  >
                    Create incident
                  </Button>
                </div>
              </Panel>

              <Panel className="p-5">
                <PanelHeader title="Investigation history" subtitle="This IP across your workspace" icon={<History size={13} />} />
                <ul className="mt-3 space-y-2.5">
                  {ipInvestigation.history.map((h) => (
                    <li key={h.date} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                          h.verdict === 'Malicious' ? 'bg-critical' : 'bg-warning',
                        )}
                      />
                      <div className="min-w-0">
                        <p className="text-[11.5px] text-primary">
                          {h.verdict}
                          <span className="ml-1.5 text-[10px] text-secondary">· {h.source}</span>
                        </p>
                        <p className="font-mono text-[9.5px] text-secondary/70">{h.date}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel className="p-5">
                <PanelHeader title="Linked indicators" subtitle="From graph correlation" icon={<Fingerprint size={13} />} />
                <div className="mt-3 space-y-2">
                  {ipInvestigation.related.map((r) => (
                    <div
                      key={r.value}
                      className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-mono text-[11px] text-primary">
                          {r.value}
                        </span>
                        <span className="block text-[9.5px] text-secondary">{r.label}</span>
                      </span>
                      <ArrowUpRight size={12} className="text-secondary" />
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Panel className="overflow-hidden">
        <PanelHeader
          title="Recent investigations"
          subtitle="Workspace activity"
          icon={<History size={13} />}
          action={<ButtonLink to="/activity" variant="ghost" size="sm">View all <ArrowRight size={11} /></ButtonLink>}
        />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['IP address', 'Risk', 'Country', 'Investigated'].map((h) => (
                  <th
                    key={h}
                    className="px-2 py-2 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-secondary"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ipHistory.map((r) => (
                <tr
                  key={r.ip}
                  className="group border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-2 py-2.5">
                    <button
                      onClick={() => scan(r.ip)}
                      className="font-mono text-[11.5px] text-primary group-hover:text-accent"
                    >
                      {r.ip}
                    </button>
                  </td>
                  <td className="px-2 py-2.5">
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          r.risk >= 85 ? 'bg-critical' : r.risk >= 70 ? 'bg-warning' : 'bg-accent',
                        )}
                      />
                      <span className="argus-mono text-[11px] text-secondary">{r.risk}</span>
                    </span>
                  </td>
                  <td className="px-2 py-2.5">
                    <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-px font-mono text-[9.5px] text-secondary">
                      {r.country}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-[11px] text-secondary">{r.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}