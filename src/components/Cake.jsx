
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Confetti } from './Effects'

const candles = [[112, 134], [136, 140], [160, 132], [184, 140], [208, 134]]

const particles = Array.from({ length: 22 }, (_, i) => ({
  x: `${(i * 37) % 100}%`,
  delay: (i % 7) * 0.6,
  duration: 5 + (i % 5),
  size: 2 + (i % 3),
}))

const sprinkles = Array.from({ length: 35 }, (_, i) => ({
  x: 48 + ((i * 47) % 224),
  y: 225 + ((i * 13) % 34),
  r: (i * 67) % 180,
  c: ['#D4AF6A', '#B34B72', '#8E72C9', '#FFF8F3'][i % 4],
}))

function drip(cy, rx, ry, n) {
  const w = (2 * rx) / n
  const edge = (x) =>
    cy + ry * Math.sqrt(Math.max(0, 1 - ((x - 160) / rx) ** 2))

  let d = `M${160 - rx} ${cy}`

  for (let i = 0; i < n; i++) {
    const a = 160 - rx + i * w
    const m = a + w / 2
    const b = a + w
    const low = edge(m) + [18, 8, 25, 11][i % 4]

    d += ` L${a} ${edge(a) + 4}
      C${a + w * 0.3} ${edge(a) + 4}
      ${a + w * 0.15} ${low}
      ${m} ${low}
      S${b - w * 0.3} ${edge(b) + 4}
      ${b} ${edge(b) + 4}`
  }

  return `${d} L${160 + rx} ${cy}
    A${rx} ${ry} 0 0 0 ${160 - rx} ${cy}Z`
}

export default function Cake() {
  const [out, setOut] = useState(candles.map(() => false))
  const done = out.every(Boolean)
  const left = out.filter(v => !v).length

  const blow = (i) => {
    setOut(prev => prev.map((v, j) => v || i === j))
  }

  return (
    <section className="relative isolate overflow-hidden px-4 py-20 sm:py-28 text-center">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/10 blur-[100px]" />

        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute bottom-0 rounded-full bg-[#D4AF6A]"
            style={{
              left: p.x,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -500],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {done && <Confetti count={110} />}

      <motion.div
        initial={{ opacity: 0, y: 45, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[510px] overflow-hidden rounded-[32px] border border-[#D4AF6A]/25 bg-[#24172C] px-4 py-9 shadow-[0_25px_100px_rgba(0,0,0,0.3)] sm:rounded-[42px] sm:px-8 sm:py-12"
      >

        {/* Decorative glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,106,0.13),transparent_65%)]" />

        <div className="relative z-10">

          <motion.div
            initial={{ opacity: 0, letterSpacing: '8px' }}
            animate={{ opacity: 1, letterSpacing: '4px' }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mb-4 text-[10px] font-semibold uppercase text-[#D4AF6A] sm:text-xs"
          >
            A little moment of magic
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={done ? 'done' : 'wish'}
              initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="title text-3xl leading-tight text-[#FFF8F3] sm:text-5xl">
                {done ? 'Wish sent to the stars ✨' : 'Make a wish'}
              </h2>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#D9C8D9] sm:text-base">
                {done
                  ? 'Close your eyes. Let the magic begin.'
                  : 'Take a breath, make your wish, and gently blow out each candle.'}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Progress */}
          <div className="mx-auto mt-6 flex max-w-[170px] items-center justify-center gap-2">
            {candles.map((_, i) => (
              <motion.div
                key={i}
                className="h-1 flex-1 rounded-full bg-[#D4AF6A]/20"
                animate={{
                  backgroundColor: out[i] ? '#D4AF6A' : '#72566E',
                }}
                transition={{ duration: 0.5 }}
              />
            ))}
          </div>

          <p className="mt-2 text-[10px] tracking-[2px] text-[#D4AF6A]/80">
            {done ? 'YOUR MOMENT IS COMPLETE' : `${5 - left} OF 5 CANDLES BLOWN`}
          </p>

          {/* Cake */}
          <motion.div
            className="relative mx-auto mt-5 w-full max-w-[370px]"
            animate={done ? { y: [0, -8, 0] } : { y: [0, -5, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              viewBox="0 0 320 300"
              className="mx-auto w-full overflow-visible"
            >
              <defs>
                <linearGradient id="cakePink" x1="0" x2="1">
                  <stop offset="0" stopColor="#A94E72" />
                  <stop offset=".35" stopColor="#F8C6D7" />
                  <stop offset=".7" stopColor="#E99CB9" />
                  <stop offset="1" stopColor="#A94E72" />
                </linearGradient>

                <linearGradient id="cakeLav" x1="0" x2="1">
                  <stop offset="0" stopColor="#766096" />
                  <stop offset=".4" stopColor="#D9C6EF" />
                  <stop offset="1" stopColor="#79649B" />
                </linearGradient>

                <linearGradient id="cakeGold" x1="0" x2="1">
                  <stop offset="0" stopColor="#8C6A35" />
                  <stop offset=".4" stopColor="#FFE9AE" />
                  <stop offset="1" stopColor="#9C7337" />
                </linearGradient>

                <radialGradient id="cakeGlow">
                  <stop offset="0" stopColor="#FFD18A" stopOpacity=".7" />
                  <stop offset="1" stopColor="#FFD18A" stopOpacity="0" />
                </radialGradient>

                <filter id="cakeShadow">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
              </defs>

              {/* Candle glow */}
              <motion.circle
                cx="160"
                cy="100"
                r="125"
                fill="url(#cakeGlow)"
                animate={{
                  opacity: done ? 0.05 : 0.3 + (left / 5) * 0.5,
                }}
                transition={{ duration: 0.8 }}
              />

              {/* Cake shadow */}
              <ellipse
                cx="160"
                cy="266"
                rx="115"
                ry="12"
                fill="#000"
                opacity=".3"
                filter="url(#cakeShadow)"
              />

              {/* Plate */}
              <ellipse cx="160" cy="268" rx="148" ry="24" fill="url(#cakeGold)" />
              <ellipse cx="160" cy="263" rx="138" ry="20" fill="#FFF9F3" />
              <ellipse cx="160" cy="261" rx="125" ry="13" fill="#F4E5E3" />

              {/* Bottom cake */}
              <path
                d="M40 195V250A120 20 0 0 0 280 250V195Z"
                fill="url(#cakeLav)"
              />

              <ellipse cx="160" cy="195" rx="120" ry="20" fill="#FFF3EC" />
              <path d={drip(195, 120, 20, 12)} fill="#FFF3EC" />

              {/* Sprinkles */}
              {sprinkles.map((s, i) => (
                <rect
                  key={i}
                  x={s.x}
                  y={s.y}
                  width="6"
                  height="2.5"
                  rx="1.2"
                  fill={s.c}
                  transform={`rotate(${s.r} ${s.x} ${s.y})`}
                />
              ))}

              {/* Upper cake */}
              <path
                d="M80 135V192A80 14 0 0 0 240 192V135Z"
                fill="url(#cakePink)"
              />

              <ellipse cx="160" cy="135" rx="80" ry="14" fill="#FFF8F3" />
              <path d={drip(135, 80, 14, 8)} fill="#FFF8F3" />

              {/* Gold pearls */}
              {Array.from({ length: 17 }, (_, i) => {
                const x = 80 + i * 10
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={192 + 14 * Math.sqrt(Math.max(0, 1 - ((x - 160) / 80) ** 2))}
                    r="3.5"
                    fill="url(#cakeGold)"
                    stroke="#FFF0C9"
                    strokeWidth=".5"
                  />
                )
              })}

              {/* Candles */}
              {candles.map(([x, y], i) => (
                <g
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-label={`Blow out candle ${i + 1}`}
                  aria-pressed={out[i]}
                  className="cursor-pointer outline-none"
                  onClick={() => blow(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      blow(i)
                    }
                  }}
                >
                  <rect
                    x={x - 12}
                    y={y - 78}
                    width="24"
                    height="80"
                    fill="transparent"
                  />

                  {/* Candle body */}
                  <rect
                    x={x - 4}
                    y={y - 42}
                    width="8"
                    height="42"
                    rx="2"
                    fill="url(#cakeGold)"
                  />

                  <path
                    d={`M${x} ${y - 42}v-6`}
                    stroke="#3A2A20"
                    strokeWidth="1.5"
                  />

                  <AnimatePresence mode="wait">
                    {!out[i] ? (
                      <motion.g
                        key="flame"
                        style={{ transformOrigin: `${x}px ${y - 47}px` }}
                        animate={{
                          scaleY: [1, 1.2, 0.92, 1.1, 1],
                          scaleX: [1, 0.9, 1.06, 0.95, 1],
                          rotate: [-3, 3, -2, 4, -3],
                        }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{
                          duration: 0.8 + i * 0.07,
                          repeat: Infinity,
                        }}
                      >
                        <motion.ellipse
                          cx={x}
                          cy={y - 57}
                          rx="13"
                          ry="18"
                          fill="#FFB84E"
                          opacity=".2"
                          animate={{ opacity: [0.1, 0.35, 0.1], scale: [1, 1.3, 1] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        />

                        <path
                          d={`M${x} ${y - 72}C${x + 11} ${y - 58} ${x + 8} ${y - 47} ${x} ${y - 47}S${x - 11} ${y - 58} ${x} ${y - 72}Z`}
                          fill="#FF9F2E"
                        />

                        <path
                          d={`M${x} ${y - 63}C${x + 5} ${y - 55} ${x + 4} ${y - 49} ${x} ${y - 49}S${x - 5} ${y - 55} ${x} ${y - 63}Z`}
                          fill="#FFF2B0"
                        />
                      </motion.g>
                    ) : (
                      <motion.g key="smoke">
                        {[0, 1, 2].map((v) => (
                          <motion.path
                            key={v}
                            d={`M${x + v * 2 - 2} ${y - 50}c-10-12 10-18 0-32s8-18 2-30`}
                            fill="none"
                            stroke="#C9BACB"
                            strokeWidth="2"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0.8, y: 0 }}
                            animate={{ pathLength: 1, opacity: 0, y: -30, x: v * 5 - 5 }}
                            transition={{ duration: 2, delay: v * 0.12 }}
                          />
                        ))}
                      </motion.g>
                    )}
                  </AnimatePresence>
                </g>
              ))}
            </svg>

            {/* Sparkles */}
            {!done && (
              <>
                <motion.span
                  className="absolute left-[7%] top-[40%] text-xl text-[#D4AF6A]"
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5], rotate: [0, 90, 180] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  ✦
                </motion.span>

                <motion.span
                  className="absolute right-[7%] top-[28%] text-lg text-[#E9BDD0]"
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  ✧
                </motion.span>
              </>
            )}
          </motion.div>

          {/* Action */}
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="mt-3"
              >
                <p className="mb-5 text-sm italic text-[#E7C9D5]">
                  May every little dream find its way to you.
                </p>

                <button
                  onClick={() => setOut(candles.map(() => false))}
                  className="rounded-full border border-[#D4AF6A]/60 px-7 py-3 text-xs font-semibold tracking-[2px] text-[#F5DFA8] transition-all duration-300 hover:bg-[#D4AF6A] hover:text-[#24172C]"
                >
                  LIGHT AGAIN ✨
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="instruction"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-2 text-[10px] tracking-[2px] text-[#D4AF6A]"
              >
                TAP THE FLAMES TO MAKE YOUR WISH
              </motion.p>
            )}
          </AnimatePresence>

          <div className="mx-auto mt-8 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent" />

          <p className="mt-4 text-[9px] tracking-[4px] text-[#D9C8D9]/60">
            MADE WITH LOVE
          </p>
        </div>
      </motion.div>
    </section>
  )
}
