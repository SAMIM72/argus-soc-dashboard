import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Check,
  ChevronRight,
  CircleDot,
  Copy,
  Fingerprint,
  Globe2,
  GlobeLock,
  Layers,
  Link2,
  Plus,
  Radar,
  Search,
  ShieldCheck,
  ShieldQuestion,
  Skull,
  Sparkles,
  Target,
  Terminal,
  TriangleAlert,
} from 'lucide-react'
import {
  Badge,
  Button,
  Input,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  Segmented,
  Tooltip,
  useToast,
} from '@/components/ui'
import { PageHeader } from '@/components/layout/PageHeader'
import { cn, severityTone } from '@/lib/utils'
import { iocFeed } from '@/data/mock'

/* ------------------------------ Domain analysis ----------------------------- */

const dnsRecords = [
  { type: 'A', name: '@', value: '203.0.113.42', ttl: '300', status: 'ok' },
  { type: 'AAAA', name: '@', value: '2001:db8:4::42', ttl: '300', status: 'ok' },
  { type: 'MX', name: '@', value: '10 mx1.acme-mail.net', ttl: '3600', status: 'ok' },
  { type: 'TXT', name: '@', value: 'v=spf1 include:_spf.acme-mail.net -all', ttl: '3600', status: 'ok' },
  { type: 'TXT', name: '_dmarc', value: 'v=DMARC1; p=reject; rua=mailto:dmarc@acme.com', ttl: '3600', status: 'ok' },
  { type: 'CAA', name: '@', value: '0 issue "digicert.com"', ttl: '86400', status: 'warn' },
]

const subdomains = [
  { host: 'api.acme.com', ip: '203.0.113.51', status: 'Clean', risk: 8 },
  { host: 'vpn.acme.com', ip: '203.0.113.52', status: 'Clean', risk: 14 },
  { host: 'staging.acme.com', ip: '10.42.6.21', status: 'Review', risk: 46 },
  { host: 'legacy.acme.com', ip: '198.51.100.77', status: 'Suspicious', risk: 71 },
  { host: 'dev-api.acme.com', ip: '203.0.113.88', status: 'Clean', risk: 19 },
]

const lookalikes = [
  { domain: 'acme-secure[.]com', similarity: 96, age: '9 hours', risk: 'critical' as const },
  { domain: 'acme-support[.]net', similarity: 91, age: '2 days', risk: 'high' as const },
  { domain: 'acme-login[.]co', similarity: 88, age: '6 days', risk: 'high' as const },
]

export function DomainAnalysis() {
  const toast = useToast()
  const [domain, setDomain] = useState('acme.com')
  const [analyzed, setAnalyzed] = useState(true)

  const analyze = () => {
    if (!domain.trim()) return
    setAnalyzed(false)
    window.setTimeout(() => {
      setAnalyzed(true)
      toast({ title: 'Domain analysis complete', description: `${domain} · 5 subdomains · 3 lookalikes.`, tone: 'accent' })
    }, 900)
  }

  return (
    <div className="space-y-4">
      <PageHeader
        badge={
          <>
            <Badge tone="iris">Intelligence</Badge>
            <span className="text-[10px] text-secondary">Simulated data</span>
          </>
        }
        title={<>Domain <span className="text-gradient-accent">analysis</span></>}
        description="Resolve DNS posture, enumerate subdomains, and detect brand-impersonating infrastructure."
        actions={
          <>
            <Button variant="secondary" size="md">
              <Terminal size={13} /> Export JSON
            </Button>
            <Button variant="primary" size="md" onClick={() => toast({ title: 'Monitoring enabled', description: 'We will alert you when this domain changes.', tone: 'success' })}>
              <Radar size={13} /> Monitor domain
            </Button>
          </>
        }
      />

      <Panel className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && analyze()}
              icon={<Globe2 size={15} />}
              placeholder="example.com"
              className="h-11 font-mono"
            />
          </div>
          <Button variant="primary" size="lg" onClick={analyze}>
            <Search size={14} /> Analyze
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] text-secondary">Try:</span>
          {['acme.com', 'acme-secure[.]com', 'acme-support[.]net'].map((d) => (
            <button
              key={d}
              onClick={() => setDomain(d)}
              className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-secondary transition-colors hover:border-accent/30 hover:text-accent"
            >
              {d}
            </button>
          ))}
        </div>
      </Panel>

      {analyzed ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="space-y-4 xl:col-span-8">
            <Panel className="relative overflow-hidden p-5">
              <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone="success" dot>Clean</Badge>
                    <Badge tone="muted">Established domain</Badge>
                  </div>
                  <h3 className="mt-3 font-mono text-[26px] font-semibold tracking-tight text-primary">
                    {domain}
                  </h3>
                  <p className="mt-1 text-[11.5px] text-secondary">
                    Registered 2011-04-18 · Expires 2027-04-18 · 14 years old
                  </p>
                </div>
                <div className="flex gap-5 sm:text-right">
                  <div>
                    <p className="argus-label text-[9px]">Risk score</p>
                    <p className="argus-mono mt-1 text-[24px] font-semibold text-success">12</p>
                  </div>
                  <div>
                    <p className="argus-label text-[9px]">Threat intel</p>
                    <p className="mt-1 text-[12px] text-primary">No matches</p>
                  </div>
                  <div>
                    <p className="argus-label text-[9px]">Reputation</p>
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-success"><BadgeCheck size={13} /> Trusted</p>
                  </div>
                </div>
              </div>
              <div className="relative mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-4">
                {[
                  { label: 'Registrar', value: 'CSC Corporate Domains' },
                  { label: 'Nameservers', value: 'ns1 · ns2.acme.net' },
                  { label: 'TLS', value: 'DigiCert · TLS 1.3' },
                  { label: 'Mail', value: 'M365 · SPF/DMARC ok' },
                ].map((r) => (
                  <div key={r.label}>
                    <p className="argus-label text-[9px]">{r.label}</p>
                    <p className="mt-1 truncate text-[11px] text-primary">{r.value}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel className="overflow-hidden">
              <PanelHeader title="DNS records" subtitle="Authoritative resolution" icon={<Layers size={13} />} action={<Badge tone="muted">6 records</Badge>} />
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr className="border-y border-white/[0.06] bg-white/[0.015]">
                      {['Type', 'Name', 'Value', 'TTL'].map((h) => (
                        <th key={h} className="px-4 py-2 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-secondary">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dnsRecords.map((r) => (
                      <tr key={r.type + r.name + r.value} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                        <td className="px-4 py-2.5"><span className="rounded border border-accent/20 bg-accent/[0.06] px-1.5 py-px font-mono text-[9.5px] text-accent">{r.type}</span></td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-secondary">{r.name}</td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-primary">{r.value}</td>
                        <td className="px-4 py-2.5">
                          <span className={cn('flex items-center gap-1.5 font-mono text-[10px]', r.status === 'warn' ? 'text-warning' : 'text-secondary')}>
                            {r.status === 'warn' ? <TriangleAlert size={10} /> : <Check size={10} className="text-success" />} {r.ttl}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>

            <Panel className="overflow-hidden">
              <PanelHeader title="Subdomain inventory" subtitle="Discovered via passive DNS and CT logs" icon={<GlobeLock size={13} />} />
              <div className="mt-3 divide-y divide-white/[0.04]">
                {subdomains.map((s) => (
                  <div key={s.host} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-white/[0.02]">
                    <span className="grid h-7 w-7 place-items-center rounded-md border border-white/[0.07] bg-white/[0.03] text-secondary"><Globe2 size={12} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-[11.5px] text-primary">{s.host}</p>
                      <p className="font-mono text-[9.5px] text-secondary/70">{s.ip}</p>
                    </div>
                    <div className="hidden w-24 sm:block">
                      <Progress value={s.risk} tone={severityTone(s.risk > 65 ? 'high' : s.risk > 30 ? 'medium' : 'low')} height={3} />
                    </div>
                    <Badge tone={s.status === 'Clean' ? 'success' : s.status === 'Review' ? 'warning' : 'critical'}>{s.status}</Badge>
                    <ChevronRight size={12} className="text-secondary/40" />
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="space-y-4 xl:col-span-4">
            <Panel className="p-5">
              <PanelHeader title="Brand protection" subtitle="Lookalike domains detected" icon={<ShieldQuestion size={13} />} action={<Badge tone="warning">3 matches</Badge>} />
              <ul className="mt-3 space-y-2">
                {lookalikes.map((l) => (
                  <li key={l.domain} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11.5px] text-primary">{l.domain}</span>
                      <span className="argus-mono text-[10.5px] text-secondary">{l.similarity}%</span>
                    </div>
                    <div className="mt-1.5"><Progress value={l.similarity} tone={severityTone(l.risk)} height={3} /></div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[9.5px] text-secondary/70">registered {l.age}</span>
                      <Badge tone={severityTone(l.risk)} className="capitalize">{l.risk}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
              <Button
                variant="secondary"
                size="sm"
                className="mt-3 w-full"
                onClick={() => toast({ title: 'Takedown requests filed', description: '3 registrar abuse contacts notified.', tone: 'warning' })}
              >
                File takedown requests
              </Button>
            </Panel>

            <Panel className="p-5">
              <PanelHeader title="Certificate chain" subtitle="DigiCert TLS RSA" icon={<ShieldCheck size={13} />} />
              <ol className="mt-3 space-y-3">
                {[
                  { name: 'DigiCert Global G2 TLS RSA', role: 'Root', valid: '2029' },
                  { name: 'DigiCert TLS RSA SHA256 2020 CA1', role: 'Intermediate', valid: '2031' },
                  { name: '*.acme.com', role: 'Leaf', valid: '2027' },
                ].map((c) => (
                  <li key={c.name} className="flex items-start gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] text-primary">{c.name}</p>
                      <p className="text-[9.5px] text-secondary/70">{c.role} · valid to {c.valid}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-success/15 bg-success/[0.04] p-2">
                <ShieldCheck size={11} className="text-success" />
                <span className="text-[10px] text-success">Certificate transparency monitored</span>
              </div>
            </Panel>
          </div>
        </div>
      ) : (
        <Panel className="p-10 text-center">
          <p className="text-[13px] text-primary">Analyzing {domain}...</p>
          <p className="mt-1 text-[11.5px] text-secondary">Resolving DNS, certificates, and brand similarity.</p>
        </Panel>
      )}
    </div>
  )
}

/* ----------------------------- Threat intelligence ---------------------------- */

const adversaries = [
  { name: 'VELVET TIDE', type: 'Nation-state', motivation: 'Espionage', confidence: 94, tone: 'critical' as const, icon: Target, campaigns: 12 },
  { name: 'SILENT CARTEL', type: 'Ransomware', motivation: 'Financial', confidence: 88, tone: 'warning' as const, icon: Skull, campaigns: 8 },
  { name: 'GLASS HARBOR', type: 'Cybercriminal', motivation: 'Financial', confidence: 76, tone: 'iris' as const, icon: CircleDot, campaigns: 5 },
]

const campaigns = [
  { name: 'OPERATION PALE HORIZON', vector: 'Spear-phishing', targets: 'Energy, Defense', status: 'Active', confidence: 96 },
  { name: 'SILENT CARTEL — RaaS', vector: 'Ransomware', targets: 'Healthcare, Legal', status: 'Active', confidence: 91 },
  { name: 'GLASS HARBOR — BEC', vector: 'Business email compromise', targets: 'Financial services', status: 'Monitoring', confidence: 74 },
  { name: 'OPERATION GLASS MERIDIAN', vector: 'Supply chain', targets: 'Technology', status: 'Dormant', confidence: 68 },
]

const attackCoverage = [
  { tactic: 'Reconnaissance', score: 62 },
  { tactic: 'Initial Access', score: 78 },
  { tactic: 'Execution', score: 71 },
  { tactic: 'Persistence', score: 55 },
  { tactic: 'Privilege Escalation', score: 64 },
  { tactic: 'Exfiltration', score: 84 },
]

export function ThreatIntelligence() {
  return (
    <div className="space-y-4">
      <PageHeader
        badge={
          <>
            <Badge tone="critical" dot>
              Live
            </Badge>
            <span className="text-[10px] text-secondary">Simulated feeds</span>
          </>
        }
        eyebrow="Intelligence"
        title={<>Threat <span className="text-gradient-accent">intelligence</span></>}
        description="Tracked adversaries, active campaigns, and MITRE ATT&CK coverage across your environment."
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => {}}>
              <Fingerprint size={13} /> Export STIX
            </Button>
            <Button variant="primary" size="md">
              <Plus size={13} /> Add source
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {adversaries.map((a, i) => (
          <motion.div key={a.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Panel hover className="h-full p-4">
              <div className="flex items-start justify-between">
                <span className={cn('grid h-9 w-9 place-items-center rounded-lg border',
                  a.tone === 'critical' && 'border-critical/20 bg-critical/10 text-critical',
                  a.tone === 'warning' && 'border-warning/20 bg-warning/10 text-warning',
                  a.tone === 'iris' && 'border-iris/20 bg-iris/10 text-iris',
                )}>
                  <a.icon size={16} />
                </span>
                <Badge tone={a.tone}>{a.type}</Badge>
              </div>
              <h3 className="mt-3 text-[13.5px] font-semibold tracking-wide text-primary">{a.name}</h3>
              <p className="text-[10.5px] text-secondary">{a.motivation} · {a.campaigns} campaigns</p>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-[10px]">
                  <span className="text-secondary">Attribution confidence</span>
                  <span className="argus-mono text-primary">{a.confidence}%</span>
                </div>
                <Progress value={a.confidence} tone={a.tone} height={3} />
              </div>
            </Panel>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="overflow-hidden xl:col-span-8">
          <PanelHeader title="Active campaigns" subtitle="Correlated with your telemetry" icon={<Radar size={13} />} action={<Badge tone="warning">2 active</Badge>} />
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-y border-white/[0.06] bg-white/[0.015]">
                  {['Campaign', 'Vector', 'Targets', 'Status', 'Confidence'].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left text-[10px] font-medium uppercase tracking-[0.12em] text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.name} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <p className="text-[11.5px] font-medium text-primary">{c.name}</p>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-secondary">{c.vector}</td>
                    <td className="px-4 py-3 text-[11px] text-secondary">{c.targets}</td>
                    <td className="px-4 py-3">
                      <Badge tone={c.status === 'Active' ? 'critical' : c.status === 'Monitoring' ? 'warning' : 'muted'} dot={c.status === 'Active'}>{c.status}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="argus-mono text-[11px] text-primary">{c.confidence}%</span>
                        <div className="w-12"><Progress value={c.confidence} tone="accent" height={3} /></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel className="p-5 xl:col-span-4">
          <PanelHeader title="MITRE ATT&CK coverage" subtitle="Detection coverage by tactic" icon={<Layers size={13} />} />
          <div className="mt-4 space-y-3">
            {attackCoverage.map((a) => (
              <div key={a.tactic}>
                <div className="mb-1 flex justify-between text-[11px]">
                  <span className="text-secondary">{a.tactic}</span>
                  <span className="argus-mono text-primary">{a.score}%</span>
                </div>
                <Progress value={a.score} tone={a.score > 75 ? 'success' : a.score > 60 ? 'accent' : 'warning'} height={4} />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-accent/15 bg-accent/[0.04] p-2.5">
            <p className="text-[10.5px] leading-relaxed text-secondary">
              <span className="text-primary">Gap:</span> Persistence coverage is 55%. Add Sysmon event ID 13 monitoring.
            </p>
          </div>
        </Panel>

        <Panel className="p-5 xl:col-span-12">
          <PanelHeader title="Intelligence feed health" subtitle="Ingestion pipeline across 14 sources" icon={<Link2 size={13} />} action={<span className="flex items-center gap-1.5 text-[10.5px] text-success"><span className="h-1.5 w-1.5 rounded-full bg-success" /> All healthy</span>} />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {[
              { name: 'MISP', items: '12.4k', age: '2m' },
              { name: 'AlienVault', items: '8.1k', age: '4m' },
              { name: 'GreyNoise', items: '3.2k', age: '1m' },
              { name: 'AbuseIPDB', items: '21.8k', age: '3m' },
              { name: 'VirusTotal', items: '6.7k', age: '6m' },
              { name: 'URLhaus', items: '2.9k', age: '5m' },
              { name: 'CISA KEV', items: '1.1k', age: '1h' },
            ].map((f) => (
              <div key={f.name} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span className="truncate text-[10.5px] font-medium text-primary">{f.name}</span>
                </div>
                <p className="argus-mono mt-1 text-[12px] text-primary">{f.items}</p>
                <p className="text-[9px] text-secondary/70">updated {f.age} ago</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}

/* -------------------------------- IOC explorer -------------------------------- */

const iocs = [
  ...iocFeed,
  { type: 'IPv4', value: '45.155.205.12', confidence: 87, source: 'C2 infrastructure', seen: '18m ago' },
  { type: 'Domain', value: 'cdn-update[.]net', confidence: 93, source: 'Malware delivery', seen: '2h ago' },
  { type: 'SHA256', value: '4b1d…9fe2', confidence: 78, source: 'Ransomware note', seen: '5h ago' },
  { type: 'URL', value: 'hxxps://login-acme[.]com/auth', confidence: 96, source: 'Phishing kit', seen: '1h ago' },
  { type: 'JA3', value: '51c6…88a0', confidence: 62, source: 'Beacon fingerprint', seen: '8h ago' },
]

type IOC = (typeof iocs)[number]

export function IOCExplorer() {
  const toast = useToast()
  const [type, setType] = useState<'All' | string>('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<IOC>(iocs[0])
  const [addOpen, setAddOpen] = useState(false)
  const [newValue, setNewValue] = useState('')

  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return iocs.filter((i) => (type === 'All' || i.type === type) && (i.value.toLowerCase().includes(q) || i.source.toLowerCase().includes(q)))
  }, [type, query])

  return (
    <div className="space-y-4">
      <PageHeader
        badge={
          <>
            <Badge tone="iris">Intelligence</Badge>
            <span className="text-[10px] text-secondary">Simulated data</span>
          </>
        }
        title={<>IOC <span className="text-gradient-accent">explorer</span></>}
        description="Search and pivot across every indicator observed in your environment."
        actions={
          <Button variant="primary" size="md" onClick={() => setAddOpen(true)}>
            <Plus size={13} /> Add indicator
          </Button>
        }
      />

      <Panel className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex-1">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search indicators by value or source..." icon={<Search size={14} />} />
          </div>
          <Segmented
            value={type}
            onChange={setType}
            options={[
              { value: 'All', label: 'All' },
              { value: 'IPv4', label: 'IPv4' },
              { value: 'Domain', label: 'Domain' },
              { value: 'URL', label: 'URL' },
              { value: 'SHA256', label: 'Hash' },
              { value: 'JA3', label: 'JA3' },
            ]}
          />
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="overflow-hidden xl:col-span-8">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
            <span className="text-[10.5px] text-secondary">
              <span className="argus-mono text-primary">{rows.length}</span> indicators
            </span>
            <span className="flex items-center gap-1 text-[10px] text-secondary/60"><CircleDot size={10} className="text-accent" /> updated 2m ago</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {rows.map((i) => {
              const active = selected.value === i.value
              return (
                <button
                  key={i.value}
                  onClick={() => setSelected(i)}
                  className={cn('flex w-full items-center gap-3 px-4 py-3 text-left transition-colors', active ? 'bg-accent/[0.05]' : 'hover:bg-white/[0.025]')}
                >
                  <span className="w-14 shrink-0">
                    <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-secondary">{i.type}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[11.5px] text-primary">{i.value}</p>
                    <p className="truncate text-[9.5px] text-secondary/70">{i.source}</p>
                  </div>
                  <div className="hidden w-20 sm:block">
                    <Progress value={i.confidence} tone={i.confidence > 90 ? 'critical' : i.confidence > 75 ? 'warning' : 'accent'} height={3} />
                  </div>
                  <span className="argus-mono w-10 text-right text-[10.5px] text-secondary">{i.confidence}%</span>
                  <span className="hidden w-14 text-right text-[9.5px] text-secondary/60 md:block">{i.seen}</span>
                  <ChevronRight size={12} className={active ? 'text-accent' : 'text-secondary/40'} />
                </button>
              )
            })}
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel className="p-5">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <Badge tone="muted">{selected.type}</Badge>
                <p className="mt-2.5 break-all font-mono text-[13.5px] text-primary">{selected.value}</p>
                <p className="mt-1 text-[10.5px] text-secondary">{selected.source}</p>
              </div>
              <Tooltip label="Copy indicator">
                <Button variant="ghost" size="icon" aria-label="Copy" onClick={() => { navigator.clipboard?.writeText(selected.value); toast({ title: 'Indicator copied', tone: 'accent' }) }}>
                  <Copy size={13} />
                </Button>
              </Tooltip>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <p className="text-[9px] uppercase tracking-wider text-secondary">Confidence</p>
                <p className="argus-mono mt-1 text-[18px] font-semibold text-primary">{selected.confidence}%</p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <p className="text-[9px] uppercase tracking-wider text-secondary">Last seen</p>
                <p className="mt-1 text-[12px] text-primary">{selected.seen}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {[
                { label: 'Prevalence in environment', value: 34 },
                { label: 'Detection coverage', value: 82 },
                { label: 'Analyst review status', value: 100 },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1 flex justify-between text-[10.5px]">
                    <span className="text-secondary">{s.label}</span>
                    <span className="argus-mono text-primary">{s.value}%</span>
                  </div>
                  <Progress value={s.value} tone={s.value > 75 ? 'success' : 'accent'} height={3} />
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="danger" size="sm" className="flex-1" onClick={() => toast({ title: 'Indicator blocked', description: 'Pushed to 1,284 assets and DNS sinkhole.', tone: 'critical' })}>
                <ShieldCheck size={12} /> Block
              </Button>
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => toast({ title: 'Indicator whitelisted', tone: 'success' })}>
                Allowlist
              </Button>
            </div>
          </Panel>

          <Panel className="p-5">
            <PanelHeader title="Related activity" subtitle="Environment observations" icon={<Sparkles size={13} />} />
            <ul className="mt-3 space-y-2.5">
              {[
                { t: '13:56', e: 'Beacon blocked on 10.42.7.19', tone: 'critical' },
                { t: '11:20', e: 'DNS query to linked domain', tone: 'warning' },
                { t: '09:04', e: 'Added to threat graph by analyst', tone: 'accent' },
              ].map((r) => (
                <li key={r.t} className="flex items-start gap-2.5">
                  <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', r.tone === 'critical' ? 'bg-critical' : r.tone === 'warning' ? 'bg-warning' : 'bg-accent')} />
                  <div>
                    <p className="text-[11px] text-primary">{r.e}</p>
                    <p className="font-mono text-[9.5px] text-secondary/70">{r.t} today</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add indicator"
        description="Indicators are scored against your environment and shared with detection rules."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (!newValue.trim()) return
                toast({ title: 'Indicator added', description: `${newValue} is now being monitored.`, tone: 'success' })
                setNewValue('')
                setAddOpen(false)
              }}
            >
              Add indicator
            </Button>
          </>
        }
      >
        <Input value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="IPv4, domain, URL, hash, or JA3" icon={<Fingerprint size={14} />} className="font-mono" />
        <p className="mt-2 text-[10.5px] text-secondary">Defanged values such as 1.2.3[.]4 are accepted.</p>
      </Modal>
    </div>
  )
}