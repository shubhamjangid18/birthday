import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { wishes, name } from '../config'

const W = 164 // box width and depth
const H = 128 // box height
const LID = 178
const LID_H = 36
const SIDES = [0, 90, 180, 270]
const EASE = [0.22, 1, 0.36, 1]
const GOLD = 'linear-gradient(90deg,#a87c3f,#f3dca8 38%,#fff6dc 50%,#d9b56f 68%,#a87c3f)'

// slow floating gold dust
const DUST = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47) % 100,
  size: 2 + (i % 3) * 1.5,
  time: 9 + (i % 5) * 2,
  delay: (i % 11) * 0.7,
}))

const paper = (i) => ({
  background: `${GOLD} center / 22px 100% no-repeat, linear-gradient(165deg, ${
    i % 2 ? '#5e1634, #35091d' : '#8a2a4d, #4d1029'
  })`,
  boxShadow: 'inset 0 0 0 1px rgba(255,235,200,.12), inset 0 -20px 30px rgba(0,0,0,.22)',
})

function GiftBox({ opening, onOpen }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-52, -18]), { stiffness: 80, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [-16, -30]), { stiffness: 80, damping: 18 })

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.button
      type="button"
      aria-label="Open your gift"
      disabled={opening}
      onClick={onOpen}
      onPointerMove={move}
      onPointerLeave={leave}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.12 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative mt-8 flex h-80 w-72 flex-col items-center justify-end rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a87c3f]"
    >
      {/* warm halo */}
      <motion.span
        className="absolute top-14 h-56 w-56 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(#ffe3a6, #f2a7bb 55%, transparent 72%)' }}
        animate={opening ? { opacity: 1, scale: 1.7 } : { opacity: [0.45, 0.75, 0.45] }}
        transition={opening ? { duration: 1.4 } : { duration: 4, repeat: Infinity }}
      />

      {/* light rising from inside */}
      {opening && (
        <motion.span
          className="pointer-events-none absolute bottom-44 h-52 w-56 blur-lg"
          style={{
            background: 'linear-gradient(to top, rgba(255,226,150,.95), transparent)',
            clipPath: 'polygon(22% 100%, 78% 100%, 100% 0, 0 0)',
            transformOrigin: 'bottom',
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.1, ease: EASE }}
        />
      )}

      <motion.span
        className="relative mb-20 block"
        style={{ width: W, height: H, perspective: 900 }}
        animate={{ y: opening ? 0 : [0, -9, 0] }}
        transition={opening ? { duration: 0.4 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.span className="absolute inset-0 block" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
          {SIDES.map((deg, i) => (
            <span key={deg} className="absolute inset-0" style={{ ...paper(i), transform: `rotateY(${deg}deg) translateZ(${W / 2}px)` }} />
          ))}
          <span
            className="absolute left-0"
            style={{ width: W, height: W, top: -W / 2, transform: 'rotateX(90deg)', background: 'radial-gradient(#fffbe8, #f0c873 45%, #4d1029)' }}
          />

          {/* lid */}
          <motion.span
            className="absolute block"
            style={{ width: LID, height: LID_H, left: (W - LID) / 2, top: -LID_H + 8, transformStyle: 'preserve-3d' }}
            animate={opening ? { y: -120, rotateZ: 10, rotateX: -14 } : { y: 0 }}
            transition={{ delay: 0.35, duration: 1.2, ease: EASE }}
          >
            {SIDES.map((deg, i) => (
              <span key={deg} className="absolute inset-0" style={{ ...paper(i), transform: `rotateY(${deg}deg) translateZ(${LID / 2}px)` }} />
            ))}
            <span
              className="absolute left-0"
              style={{
                width: LID,
                height: LID,
                top: (LID_H - LID) / 2,
                transform: `rotateX(90deg) translateZ(${LID_H / 2}px)`,
                background: `${GOLD} center / 22px 100% no-repeat, linear-gradient(#c79a55,#fff0c9,#c79a55) center / 100% 22px no-repeat, #7a2142`,
              }}
            />
            {/* satin bow */}
            <svg viewBox="0 0 120 80" className="absolute left-1/2 w-32" style={{ top: -58, marginLeft: -64 }} aria-hidden="true">
              <defs>
                <linearGradient id="bow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff3d2" />
                  <stop offset=".5" stopColor="#e3c17f" />
                  <stop offset="1" stopColor="#a87c3f" />
                </linearGradient>
              </defs>
              <g fill="url(#bow)" stroke="#97703a" strokeWidth=".8">
                <path d="M58 52 34 76l11-1 4 7 15-28ZM62 52l24 24-11-1-4 7-15-28Z" />
                <path d="M60 52C38 10 4 14 12 36c6 18 30 22 48 16ZM60 52c22-42 56-38 48-16-6 18-30 22-48 16Z" />
                <rect x="50" y="43" width="20" height="17" rx="7" />
              </g>
            </svg>
          </motion.span>
        </motion.span>
      </motion.span>

      <span className="absolute bottom-16 h-4 w-44 rounded-full bg-[#4d1029]/30 blur-lg" />
      <span className="relative font-serif text-lg italic">{opening ? 'Opening your gift…' : 'Tap to open'}</span>
    </motion.button>
  )
}

export default function Surprise() {
  const [n, setN] = useState(-1)
  const [opening, setOpening] = useState(false)
  const reduce = useReducedMotion()
  const open = n >= 0
  const last = n === wishes.length - 1

  useEffect(() => {
    if (!opening) return
    const t = setTimeout(() => {
      setN(0)
      setOpening(false)
    }, 2000)
    return () => clearTimeout(t)
  }, [opening])

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center text-[#4a1830]"
        style={{ background: 'radial-gradient(circle at 50% 45%, #fff8ee 0%, #fbe3e3 55%, #f3ccd3 100%)' }}
      >
        {!reduce &&
          DUST.map((d, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 rounded-full bg-[#c79a55]"
              style={{ left: `${d.left}%`, width: d.size, height: d.size, boxShadow: '0 0 8px 2px rgba(231,192,117,.7)' }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: -600, opacity: [0, open ? 0.9 : 0.5, 0] }}
              transition={{ duration: d.time, delay: d.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}

        <motion.h2
          key={open ? 'wish' : 'wait'}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative font-serif text-4xl font-light leading-tight sm:text-5xl"
        >
          {open ? `For you, ${name}` : 'Something made with care'}
        </motion.h2>

        <AnimatePresence mode="wait">
          {!open ? (
            <GiftBox key="box" opening={opening} onOpen={() => (reduce ? setN(0) : setOpening(true))} />
          ) : (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 50, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: EASE }}
              className="relative mt-10 flex w-full max-w-md flex-col items-center"
            >
              {/* letter card */}
              <div className="w-full rounded-[1.75rem] border border-[#d9b56f]/60 bg-[#fffaf3]/90 p-3 shadow-[0_30px_70px_-25px_rgba(122,33,66,.45)] backdrop-blur">
                <div className="flex min-h-[15rem] items-center justify-center rounded-[1.25rem] border border-[#d9b56f]/40 px-6 py-10">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={n}
                      aria-live="polite"
                      initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="font-serif text-2xl leading-relaxed sm:text-3xl"
                    >
                      {wishes[n]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* progress */}
              <div className="mt-6 flex gap-2" aria-hidden="true">
                {wishes.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === n ? 'w-6 bg-[#7a2142]' : 'w-1.5 bg-[#7a2142]/25'}`} />
                ))}
              </div>

              <motion.button
                type="button"
                onClick={() => setN((n + 1) % wishes.length)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 rounded-full bg-[#6b1a39] px-8 py-3.5 font-medium text-[#fff3d9] shadow-lg shadow-[#6b1a39]/30"
              >
                {last ? 'Read them again' : 'One more wish'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  )
}