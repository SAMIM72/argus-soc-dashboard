import {
  Activity,
  BookOpen,
  Boxes,
  Bug,
  FileText,
  Globe2,
  LayoutDashboard,
  ListTree,
  Network,
  Radar,
  ScanSearch,
  Settings,
  ShieldCheck,
  ShieldHalf,
  Siren,
  Fingerprint,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  label: string
  to: string
  icon: LucideIcon
  badge?: string
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Command Center', to: '/', icon: LayoutDashboard }],
  },
  {
    label: 'Intelligence',
    items: [
      { label: 'IP Intelligence', to: '/ip-intelligence', icon: Globe2 },
      { label: 'Domain Analysis', to: '/domain-analysis', icon: Network },
      { label: 'Threat Intelligence', to: '/threat-intelligence', icon: Radar },
      { label: 'IOC Explorer', to: '/ioc-explorer', icon: ScanSearch },
    ],
  },
  {
    label: 'Security Operations',
    items: [
      {
        label: 'Vulnerability Center',
        to: '/vulnerabilities',
        icon: Bug,
        badge: '37',
      },
      { label: 'Security Headers', to: '/security-headers', icon: ShieldCheck },
      { label: 'Incident Response', to: '/incidents', icon: Siren, badge: '14' },
      { label: 'Asset Inventory', to: '/assets', icon: Boxes },
    ],
  },
  {
    label: 'Reporting',
    items: [
      { label: 'Security Reports', to: '/reports', icon: FileText },
      { label: 'Activity Logs', to: '/activity', icon: Activity },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Settings', to: '/settings', icon: Settings },
      { label: 'Documentation', to: '/docs', icon: BookOpen },
    ],
  },
]

export const allNavItems = navGroups.flatMap((g) => g.items)

export const pageMeta: Record<string, { title: string; eyebrow: string }> = {
  '/': { title: 'Command Center', eyebrow: 'Overview' },
  '/ip-intelligence': { title: 'IP Intelligence', eyebrow: 'Intelligence' },
  '/domain-analysis': { title: 'Domain Analysis', eyebrow: 'Intelligence' },
  '/threat-intelligence': { title: 'Threat Intelligence', eyebrow: 'Intelligence' },
  '/ioc-explorer': { title: 'IOC Explorer', eyebrow: 'Intelligence' },
  '/vulnerabilities': { title: 'Vulnerability Center', eyebrow: 'Security Operations' },
  '/security-headers': { title: 'Security Headers', eyebrow: 'Security Operations' },
  '/incidents': { title: 'Incident Response', eyebrow: 'Security Operations' },
  '/assets': { title: 'Asset Inventory', eyebrow: 'Security Operations' },
  '/reports': { title: 'Security Reports', eyebrow: 'Reporting' },
  '/activity': { title: 'Activity Logs', eyebrow: 'Reporting' },
  '/settings': { title: 'Settings', eyebrow: 'System' },
  '/docs': { title: 'Documentation', eyebrow: 'System' },
}

export const otherIcons = { ShieldHalf, Fingerprint, ListTree }