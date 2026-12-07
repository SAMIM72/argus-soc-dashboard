import { useId } from 'react'
import { motion } from 'framer-motion'

export function ScoreRing({
  value,
  size = 220,
  stroke = 12,
  label = 'Security score',
}: {
  value: number
  size?: number
  stroke?: number
  label?: string
}) {
  const gid = useId().replace(/:/g, '')
  const r = (size - stroke) / 2 - 6
  const c = 2 * Math.PI * r
  const pct = Math.min(100, Math.max(0, value)) / 100

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`score-${gid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#35D5F2" />
            <stop offset="55%" stopColor="#5BC8F5" />
            <stop offset="100%" stopColor="#786BFF" />
          </linearGradient>
          <filter id={`glow-${gid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(132,147,168,0.12)"
          strokeWidth={stroke}
        />

        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#score-${gid})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          filter={`url(#glow-${gid})`}
        />

        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r - stroke - 7}
          fill="none"
          stroke="rgba(53,213,242,0.16)"
          strokeWidth="1"
          strokeDasharray="2 7"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="argus-mono text-[42px] font-semibold leading-none tracking-tight text-primary"
        >
          {value}
          <span className="ml-1 text-[16px] font-normal text-secondary">/100</span>
        </motion.span>
        <span className="argus-label mt-2 text-[9.5px]">{label}</span>
      </div>
    </div>
  )
}