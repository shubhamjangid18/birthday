import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'

const words = ['A little something.', 'Made just for you.', 'Open it gently.', 'Smile.']
// stage: 0 box band, 1 ribbon khulta hai, 2 dhakkan uthta hai, 3 roshni
const timings = [2600, 3800, 5000, 6600] // last value = site open

export default function Welcome({ onOpen }) {
  const [stage, setStage] = useState(0)
  const openRef = useRef(onOpen)
  openRef.current = onOpen

  useEffect(() => {
    const timers = timings.map((ms, i) =>
      setTimeout(() => (i < 3 ? setStage(i + 1) : openRef.current()), ms)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        role="status"
        aria-label="Opening your gift"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden text-[#4A2140]"
        style={{ background: 'radial-gradient(circle at 50% 40%, #FFF3F1 0%, #F9DCE1 55%, #EFC3CD 100%)' }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.svg
          viewBox="0 0 240 260"
          className="w-64 max-w-[75vw] overflow-visible"
          aria-hidden
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 11 }}
        >
          <defs>
            <linearGradient id="box" x1="0" x2="1">
              <stop offset="0" stopColor="#8E2F52" />
              <stop offset=".35" stopColor="#C4567A" />
              <stop offset="1" stopColor="#782443" />
            </linearGradient>
            <linearGradient id="lid" x1="0" x2="1">
              <stop offset="0" stopColor="#A33A60" />
              <stop offset=".35" stopColor="#DA7092" />
              <stop offset="1" stopColor="#8B2C4E" />
            </linearGradient>
            <linearGradient id="satin" x1="0" x2="1">
              <stop offset="0" stopColor="#D9B77C" />
              <stop offset=".45" stopColor="#FFF1CF" />
              <stop offset="1" stopColor="#C49B5C" />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#FFFDF4" />
              <stop offset=".4" stopColor="#FFE6A8" stopOpacity=".8" />
              <stop offset="1" stopColor="#FFE6A8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="shadow">
              <stop offset="0" stopColor="#5B1A34" stopOpacity=".4" />
              <stop offset="1" stopColor="#5B1A34" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="120" cy="232" rx="105" ry="15" fill="url(#shadow)" />

          {/* box body */}
          <rect x="45" y="122" width="150" height="108" rx="5" fill="url(#box)" />
          <rect x="106" y="122" width="28" height="108" fill="url(#satin)" />
          <rect x="45" y="122" width="150" height="14" fill="#3D0F22" opacity=".25" />

          {/* andar se roshni */}
          <motion.ellipse
            cx="120" cy="118" rx="115" ry="80" fill="url(#glow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 2 ? 1 : 0 }}
            transition={{ duration: 0.8 }}
          />

          {/* dhakkan + bow */}
          <motion.g
            animate={stage >= 2 ? { y: -82, x: 18, rotate: 14 } : { y: 0, x: 0, rotate: [0, -1.5, 1.5, 0] }}
            transition={
              stage >= 2
                ? { type: 'spring', stiffness: 70, damping: 12 }
                : { duration: 0.5, delay: 1.2, repeat: Infinity, repeatDelay: 0.8 }
            }
          >
            <rect x="36" y="96" width="168" height="34" rx="5" fill="url(#lid)" />
            <rect x="36" y="96" width="168" height="4" rx="2" fill="#fff" opacity=".25" />
            <rect x="105" y="96" width="30" height="34" fill="url(#satin)" />

            <motion.g
              animate={stage >= 1 ? { opacity: 0, scale: 1.25, y: -30 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              stroke="#B48A4C" strokeWidth=".8" fill="url(#satin)"
            >
              <path d="M118 93 L92 118 L103 117 L106 127 L124 96 Z" />
              <path d="M122 93 L148 118 L137 117 L134 127 L116 96 Z" />
              <path d="M120 93 C96 52 56 62 68 84 C78 101 104 97 120 93 Z" />
              <path d="M120 93 C144 52 184 62 172 84 C162 101 136 97 120 93 Z" />
              <rect x="110" y="83" width="20" height="17" rx="7" />
            </motion.g>
          </motion.g>
        </motion.svg>

        <div className="mt-8 h-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              className="font-serif text-xl italic"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.85, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {words[stage]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* roshni poori screen par, phir site */}
        {stage === 3 && (
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#FFF8F0]"
            initial={{ clipPath: 'circle(0% at 50% 42%)' }}
            animate={{ clipPath: 'circle(120% at 50% 42%)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        )}
      </motion.div>
    </MotionConfig>
  )
}