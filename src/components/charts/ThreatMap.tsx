import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Radio } from 'lucide-react'
import type { Hotspot } from '@/data/mock'
import { cn } from '@/lib/utils'

type Pt = [number, number]

const continents: Pt[][] = [
  // North America
  [[6, 20], [14, 13], [24, 10], [31, 13], [33, 19], [28, 24], [30, 30], [26, 36], [20, 38], [16, 33], [12, 27], [7, 25]],
  // Central America
  [[22, 38], [27, 40], [29, 44], [25, 46], [21, 43]],
  // South America
  [[28, 46], [36, 45], [41, 52], [40, 60], [36, 68], [31, 74], [28, 68], [27, 59], [25, 51]],
  // Greenland
  [[36, 7], [43, 5], [46, 10], [44, 15], [39, 15], [36, 11]],
  // Europe
  [[46, 17], [52, 13], [58, 15], [61, 20], [58, 25], [52, 26], [47, 23]],
  // British Isles
  [[45, 18], [47, 17], [48, 20], [46, 21]],
  // Africa
  [[47, 28], [54, 26], [60, 29], [64, 34], [63, 42], [59, 50], [55, 58], [50, 57], [47, 50], [45, 42], [45, 34]],
  // Middle East
  [[58, 27], [64, 27], [68, 31], [65, 35], [60, 33]],
  // Asia
  [[60, 12], [70, 9], [80, 11], [89, 15], [93, 22], [90, 28], [84, 30], [81, 36], [76, 38], [72, 34], [68, 30], [63, 27], [59, 21]],
  // India
  [[67, 35], [72, 35], [73, 41], [70, 45], [67, 41]],
  // SE Asia
  [[76, 40], [82, 42], [86, 46], [84, 51], [79, 50], [76, 45]],
  // Japan
  [[87, 25], [89, 24], [90, 28], [88, 30]],
  // Indonesia
  [[78, 52], [85, 53], [90, 56], [87, 58], [80, 56]],
  // Australia
  [[83, 60], [92, 58], [96, 63], [94, 69], [88, 70], [83, 66]],
  // New Zealand
  [[96, 68], [98, 67], [98, 71], [96, 72]],
  // Madagascar
  [[62, 56], [64, 55], [64, 60], [62, 61]],
]

function inPoly(x: number, y: number, poly: Pt[]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

const levelColor: Record<Hotspot['level'], string> = {
  critical: '#FF5263',
  high: '#F5B942',
  medium: '#35D5F2',
  low: '#8493A8',
}

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 7],
  [7, 8],
  [3, 0],
  [5, 4],
  [8, 9],
  [4, 12],
  [0, 4],
]

export function ThreatMap({
  hotspots,
  selected,
  onSelect,
  className,
}: {
  hotspots: Hotspot[]
  selected?: string | null
  onSelect?: (h: Hotspot | null) => void
  className?: string
}) {
  const [hover, setHover] = useState<number | null>(null)

  const dots = useMemo(() => {
    const out: { x: number; y: number }[] = []
    const step = 1.7
    for (let y = 4; y < 76; y += step) {
      for (let x = 4; x < 99; x += step) {
        if (continents.some((p) => inPoly(x, y, p))) out.push({ x, y })
      }
    }
    return out
  }, [])

  const active = hover !== null ? hotspots[hover] : null

  return (
    <div className={cn('relative aspect-[100/78] w-full', className)}>
      <div className="argus-grid-bg absolute inset-0 opacity-40" />

      <svg
        viewBox="0 0 100 78"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="map-vignette" cx="50%" cy="45%" r="60%">
            <stop offset="60%" stopColor="#35D5F2" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#35D5F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="100" height="78" fill="url(#map-vignette)" />

        <g opacity="0.55">
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="0.42" fill="#8493A8" opacity="0.42" />
          ))}
        </g>

        <g>
          {links.map(([a, b], i) => {
            const p1 = hotspots[a]
            const p2 = hotspots[b]
            if (!p1 || !p2) return null
            const mx = (p1.x + p2.x) / 2
            const my = (p1.y + p2.y) / 2 - 8
            return (
              <motion.path
                key={i}
                d={`M${p1.x},${p1.y} Q${mx},${my} ${p2.x},${p2.y}`}
                fill="none"
                stroke="#35D5F2"
                strokeOpacity="0.22"
                strokeWidth="0.22"
                initial={{ pathLength: 0 } as any}
                animate={{ pathLength: 1 } as any}
                transition={{ duration: 1.6, delay: 0.5 + i * 0.08 }}
              />
            )
          })}
        </g>

        {hotspots.map((h, i) => {
          const c = levelColor[h.level]
          const isActive = hover === i || selected === h.id
          const base = h.level === 'critical' ? 1.5 : h.level === 'high' ? 1.15 : 0.9
          return (
            <g
              key={h.id}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect?.(selected === h.id ? null : h)}
              className="cursor-pointer"
            >
              <circle cx={h.x} cy={h.y} r={base * 3.4} fill="transparent" />
              <motion.circle
                cx={h.x}
                cy={h.y}
                r={base * 2.6}
                fill={c}
                animate={{ opacity: [0.28, 0.02], scale: [0.7, 1.5] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: i * 0.19,
                  ease: 'easeOut',
                }}
                style={{ transformOrigin: `${h.x}px ${h.y}px` }}
              />
              <circle
                cx={h.x}
                cy={h.y}
                r={base * 2}
                fill={c}
                opacity={isActive ? 0.3 : 0.12}
              />
              <circle
                cx={h.x}
                cy={h.y}
                r={base}
                fill={c}
                stroke={isActive ? '#F0F5FC' : 'rgba(7,11,18,0.8)'}
                strokeWidth={isActive ? 0.3 : 0.18}
              />
            </g>
          )
        })}
      </svg>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, x: '-50%', y: '-112%', scale: 0.97 }}
            animate={{ opacity: 1, x: '-50%', y: '-118%', scale: 1 }}
            exit={{ opacity: 0, x: '-50%', y: '-112%', scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute z-20 w-[190px] rounded-lg border border-white/10 bg-[#0A1322]/95 p-2.5 shadow-lift backdrop-blur"
            style={{
              left: `${Math.min(78, Math.max(22, active.x))}%`,
              top: `${(active.y / 78) * 100}%`,
            }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: levelColor[active.level] }}
              />
              <p className="text-[11.5px] font-medium text-primary">
                {active.city}, {active.country}
              </p>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="argus-mono text-[15px] font-semibold text-primary">
                {active.count}
              </span>
              <span className="text-[10px] text-secondary">events / 24h</span>
            </div>
            <div className="mt-1.5 border-t border-white/[0.06] pt-1.5">
              <p className="flex items-center gap-1 text-[10px] text-secondary">
                <MapPin size={9} /> {active.category}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute bottom-0 left-0 flex items-center gap-3 text-[9.5px] text-secondary">
        {(['critical', 'high', 'medium', 'low'] as const).map((l) => (
          <span key={l} className="flex items-center gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: levelColor[l] }}
            />
            <span className="capitalize">{l}</span>
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute right-0 top-0 flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#080D16]/70 px-2 py-1 text-[9.5px] text-secondary backdrop-blur">
        <Radio size={9} className="text-accent animate-pulse-dot" />
        Live · simulated
      </div>
    </div>
  )
}