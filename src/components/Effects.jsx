import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Star, Sparkle, Flower2 } from 'lucide-react'

const rand = (a, b) => a + Math.random() * (b - a)
const pick = (list, i) => list[i % list.length]

// soft bokeh lights, floating icons and twinkles
export function Floating({ count = 14 }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    Icon: pick([Sparkle, Flower2, Star], i), left: rand(2, 94), top: rand(2, 92), size: rand(10, 26), dur: rand(5, 10), delay: rand(0, 4), x: rand(-20, 20),
  })), [count])
  const orbs = useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    left: rand(-10, 80), top: rand(0, 85), size: rand(90, 190), dur: rand(9, 15), color: pick(['#F6A9C0', '#C3AEF0', '#EBCB8B'], i),
  })), [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.span key={`orb${i}`} className="absolute rounded-full"
          style={{ left: `${o.left}%`, top: `${o.top}%`, width: o.size, height: o.size, background: `radial-gradient(circle, ${o.color}88, transparent 70%)` }}
          animate={{ x: [0, 30, -20, 0], y: [0, -30, 15, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: o.dur, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {items.map(({ Icon, ...p }, i) => (
        <motion.span key={i} className={`absolute ${pick(['text-rose/50', 'text-gold/70', 'text-[#8E72C9]/50'], i)}`} style={{ left: `${p.left}%`, top: `${p.top}%` }}
          animate={{ y: [0, -35, 0], x: [0, p.x, 0], rotate: [0, 90, 0], scale: [0.6, 1.15, 0.6], opacity: [0.15, 1, 0.15] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}>
          <Icon size={p.size} strokeWidth={1.2} />
        </motion.span>
      ))}
    </div>
  )
}

const colors = ['#E88BA8', '#B9A3E3', '#D4AF6A', '#F6CBD6', '#F5DFA8']
const shapes = [
  { width: 14, height: 11, borderRadius: '80% 0 80% 0' }, // petal
  { width: 7, height: 14, borderRadius: 2 },              // paper strip
  { width: 8, height: 8, borderRadius: '50%' },           // dot
]

// petals and paper that sway and flip while falling
export function Confetti({ count = 36 }) {
  const reduce = useReducedMotion()
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: rand(0, 100), sway: rand(20, 70) * (i % 2 ? 1 : -1), dur: rand(3.5, 6), delay: rand(0, 1.5), spin: rand(360, 900),
    color: pick(colors, i), shape: pick(shapes, i),
  })), [count])
  if (reduce) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {bits.map((b, i) => (
        <motion.span key={i} className="absolute -top-5" style={{ ...b.shape, left: `${b.left}%`, background: b.color }}
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 850, x: [0, b.sway, -b.sway / 2, b.sway], rotate: b.spin, rotateX: b.spin * 2, opacity: [1, 1, 1, 0] }}
          transition={{ duration: b.dur, delay: b.delay, ease: [0.3, 0.2, 0.7, 1] }} />
      ))}
    </div>
  )
}

// layered flower that opens petal by petal, then turns slowly
export function Bloom({ className = '', size = 220 }) {
  const layers = [
    { n: 12, cy: -28, rx: 9, ry: 21, fill: '#D9CCF2', turn: 0 },
    { n: 10, cy: -19, rx: 9, ry: 17, fill: '#F3AFC2', turn: 18 },
    { n: 8, cy: -11, rx: 7, ry: 12, fill: '#FBDDE5', turn: 0 },
  ]
  return (
    <motion.svg aria-hidden viewBox="-50 -50 100 100" width={size} height={size} className={`pointer-events-none ${className}`}
      initial="closed" whileInView="open" viewport={{ once: true }}>
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}>
        {layers.map((l, a) => Array.from({ length: l.n }, (_, i) => (
          <g key={`${a}-${i}`} transform={`rotate(${(360 / l.n) * i + l.turn})`}>
            <motion.ellipse cy={l.cy} rx={l.rx} ry={l.ry} fill={l.fill} stroke="#fff" strokeWidth=".6" fillOpacity=".85"
              variants={{ closed: { scale: 0, opacity: 0 }, open: { scale: 1, opacity: 1 } }}
              transition={{ delay: a * 0.35 + i * 0.05, duration: 1, ease: 'easeOut' }} />
          </g>
        )))}
        <circle r="7" fill="#D4AF6A" />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} r="1.4" cy="-8" fill="#F5DFA8" transform={`rotate(${36 * i})`} />
        ))}
      </motion.g>
    </motion.svg>
  )
}