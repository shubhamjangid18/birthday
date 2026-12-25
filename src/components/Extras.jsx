import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const colors = ['#D4AF6A', '#E88BA8', '#B9A3E3']

// sparkle burst wherever the screen is tapped
function Burst({ x, y }) {
  return (
    <span aria-hidden className="pointer-events-none fixed z-50" style={{ left: x, top: y }}>
      <motion.span className="absolute -left-6 -top-6 h-12 w-12 rounded-full border-2 border-gold"
        initial={{ scale: 0.2, opacity: 1 }} animate={{ scale: 1.6, opacity: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} />
      {Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2
        const far = i % 2 ? 34 : 56
        return (
          <motion.span key={i} className="absolute -left-1 -top-1 h-2 w-2 rounded-full"
            style={{ background: colors[i % 3], boxShadow: `0 0 10px 2px ${colors[i % 3]}` }}
            initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
            animate={{ x: Math.cos(angle) * far, y: Math.sin(angle) * far + 14, scale: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }} />
        )
      })}
    </span>
  )
}

export default function Extras() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const tip = useTransform(smooth, (v) => `${v * 100}%`)
  const [end, setEnd] = useState(false)
  const [taps, setTaps] = useState([])

  useMotionValueEvent(scrollYProgress, 'change', (v) => setEnd(v > 0.96))

  useEffect(() => {
    let id = 0
    const tap = (e) => {
      if (!e.clientX && !e.clientY) return // keyboard clicks
      setTaps((t) => [...t.slice(-4), { id: ++id, x: e.clientX, y: e.clientY }])
    }
    window.addEventListener('click', tap)
    return () => window.removeEventListener('click', tap)
  }, [])

  const move = () =>
    window.scrollTo({ top: end ? 0 : window.scrollY + window.innerHeight * 0.85, behavior: 'smooth' })

  return (
    <>
      {/* progress bar with a glowing tip */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-40 h-1 bg-white/40">
        <motion.div style={{ scaleX: smooth }} className="h-full origin-left bg-gradient-to-r from-[#8E72C9] via-rose to-gold" />
        <motion.span style={{ left: tip }} className="absolute -top-1 -ml-1.5 h-3 w-3 rounded-full bg-white shadow-[0_0_14px_5px_rgba(212,175,106,.8)]" />
      </div>

      {taps.map((t) => <Burst key={t.id} x={t.x} y={t.y} />)}

      {/* scroll hint, turns into back-to-top at the end */}
      <motion.div className="pointer-events-none fixed inset-x-0 z-40 flex justify-center"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, type: 'spring' }}>
        <motion.button layout onClick={move} whileTap={{ scale: 0.92 }}
          className="glass pointer-events-auto relative flex items-center gap-3 rounded-full py-2 pl-5 pr-2 text-sm font-medium text-plum">
          <motion.span aria-hidden className="absolute inset-0 rounded-full border border-gold"
            animate={{ scale: [1, 1.15], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
          <AnimatePresence mode="wait">
            <motion.span key={end ? 'top' : 'more'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              {end ? 'Watch it again' : 'Scroll, there’s more'}
            </motion.span>
          </AnimatePresence>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plum text-cream">
            <motion.span animate={{ y: end ? [0, -3, 0] : [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
              {end ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </motion.span>
          </span>
        </motion.button>
      </motion.div>
    </>
  )
}