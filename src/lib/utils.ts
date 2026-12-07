import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatNumber = (n: number) => new Intl.NumberFormat('en-US').format(n)

export type Tone = 'accent' | 'iris' | 'success' | 'warning' | 'critical' | 'muted'

export const toneText: Record<Tone, string> = {
  accent: 'text-accent',
  iris: 'text-iris',
  success: 'text-success',
  warning: 'text-warning',
  critical: 'text-critical',
  muted: 'text-secondary',
}

export const toneBg: Record<Tone, string> = {
  accent: 'bg-accent/[0.12] text-accent border-accent/20',
  iris: 'bg-iris/[0.12] text-iris border-iris/20',
  success: 'bg-success/[0.12] text-success border-success/20',
  warning: 'bg-warning/[0.12] text-warning border-warning/20',
  critical: 'bg-critical/[0.12] text-critical border-critical/20',
  muted: 'bg-white/[0.05] text-secondary border-white/10',
}

export const toneStroke: Record<Tone, string> = {
  accent: '#35D5F2',
  iris: '#786BFF',
  success: '#36D399',
  warning: '#F5B942',
  critical: '#FF5263',
  muted: '#8493A8',
}

export const severityTone = (s: string): Tone => {
  switch (s.toLowerCase()) {
    case 'critical':
      return 'critical'
    case 'high':
      return 'warning'
    case 'medium':
      return 'accent'
    case 'low':
      return 'muted'
    default:
      return 'muted'
  }
}

export function timeAgo(minutes: number) {
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const h = Math.floor(minutes / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}