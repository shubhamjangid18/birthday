
import { useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring
} from 'framer-motion'

import { Floating, Bloom } from './Effects'
import { name } from '../config'

// Updated birthday message
const paragraphs = [
  'Some people become a part of our days in the most unexpected ways, through random conversations, silly jokes, little arguments, and moments that make us laugh.',

  'And somehow, even the simplest moments become memories worth keeping.',

  'I hope life brings you more reasons to smile, more places to explore, more books to get lost in, and people around you who make you feel understood and appreciated.',

  'On your difficult days, I hope you find strength. And on your happiest days, I hope you have a hundred reasons to smile even more.',

  'Keep being your wonderfully unpredictable self.',
]

const GOLD =
  'linear-gradient(135deg, #9C7430, #F8E3AE 30%, #B8925A 55%, #FFF0C4 75%, #9C7430)'

const reveal = {
  off: { opacity: 0, y: 18, filter: 'blur(8px)' },
  on: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1 },
  },
}

export default function Message() {
  const ref = useRef(null)

  const seen = useInView(ref, {
    once: true,
    amount: 0.2,
  })

  const still = useReducedMotion()

  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 90,
    damping: 15,
  })

  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 90,
    damping: 15,
  })

  // Card gently follows the mouse
  const tilt = (e) => {
    if (still || e.pointerType !== 'mouse') return

    const r = e.currentTarget.getBoundingClientRect()

    rotateY.set(
      ((e.clientX - r.left) / r.width - 0.5) * 6
    )

    rotateX.set(
      ((e.clientY - r.top) / r.height - 0.5) * -4
    )
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <section
      id="message"
      className="relative overflow-hidden px-5 py-32"
      style={{
        background:
          'linear-gradient(180deg, #FFF8F3 0%, #F6D9DF 35%, #E4D8F3 70%, #FFF8F3 100%)',
      }}
    >
      <Floating count={10} />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 80 }}
        animate={seen ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 1.3,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative mx-auto max-w-xl"
        style={{ perspective: 1200 }}
      >
        <motion.article
          onPointerMove={tilt}
          onPointerLeave={reset}
          initial="off"
          animate={seen ? 'on' : 'off'}
          variants={{
            off: {},
            on: {
              transition: {
                delayChildren: 0.7,
                staggerChildren: 0.7,
              },
            },
          }}
          className="relative rounded-[1.75rem] p-[3px] shadow-[0_45px_80px_-35px_rgba(100,45,85,.6)]"
          style={{
            rotateX,
            rotateY,
            background: GOLD,
          }}
        >
          <Bloom
            className="absolute -right-8 -top-10 z-10"
            size={100}
          />

          <Bloom
            className="absolute -bottom-10 -left-8 z-10"
            size={100}
          />

          <div className="relative overflow-hidden rounded-[calc(1.75rem-3px)] bg-gradient-to-b from-[#FFFDF9] to-[#FFF3EF] px-7 py-16 text-center sm:px-14">

            <div
              aria-hidden
              className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-[#B8925A]/40"
            />

            {/* One-time light sweep */}
            {!still && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,226,160,.45), transparent)',
                }}
                initial={{ left: '-60%' }}
                animate={seen ? { left: '160%' } : {}}
                transition={{
                  delay: 1,
                  duration: 2,
                  ease: 'easeInOut',
                }}
              />
            )}

            <motion.h2
              variants={reveal}
              className="title text-5xl italic text-rose sm:text-6xl"
            >
              Hey {name},
            </motion.h2>

            <motion.div
              aria-hidden
              variants={reveal}
              className="mt-6 flex items-center justify-center gap-3 text-gold"
            >
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
              ✦
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
            </motion.div>

            {paragraphs.map((p) => (
              <motion.p
                key={p}
                variants={reveal}
                className="mt-8 font-serif text-xl leading-loose text-plum sm:text-2xl"
              >
                {p}
              </motion.p>
            ))}

            <motion.p
              variants={reveal}
              className="mt-12 font-serif text-lg italic text-[#9C7430]"
            >
              Stay happy, Rucha. And never stop being the Acha Baccha Ruchaa. ❤️
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-8 font-serif text-2xl italic text-rose"
            >
              Happy Birthday!
            </motion.p>

          </div>
        </motion.article>
      </motion.div>
    </section>
  )
}
