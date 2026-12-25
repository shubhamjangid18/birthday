
import { motion, useReducedMotion } from 'framer-motion'
import { Bloom } from './Effects'
import { name } from '../config'

export default function Finale() {
  const reduceMotion = useReducedMotion()

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
      filter: reduceMotion ? 'blur(0px)' : 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFF9F5] via-[#F9EDEF] to-[#F4E5E8] px-5 pb-24 pt-28 text-center sm:px-8 sm:pt-36">

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#E8B9C8]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-96 w-96 rounded-full bg-[#D8C2D9]/20 blur-[100px]" />

      <div className="pointer-events-none absolute right-0 top-1/2 -z-10 h-80 w-80 rounded-full bg-[#F3D8C1]/20 blur-[100px]" />

      {/* Main closing message */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={reveal}
        className="relative mx-auto max-w-4xl"
      >

        {/* Small decorative label */}
        <div className="mb-9 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C59A72]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.45em] text-[#A77C83] sm:text-xs">
            A little something for you
          </span>

          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C59A72]" />
        </div>

        {/* Main heading */}
        <h2 className="title text-5xl leading-[1.25] tracking-tight text-[#44333A] sm:text-7xl md:text-8xl">

          Stay Happy.

          <br />

          Stay Amazing.

          <br />

          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#A45D75] via-[#C18A9B] to-[#A45D75]">
            Always Smile.
          </span>

        </h2>

        {/* Supporting message */}
        <p className="mx-auto mt-9 max-w-lg font-serif text-base leading-relaxed text-[#88727B] sm:text-xl">

          Wishing you a beautiful year ahead,

          <span className="font-semibold text-[#493640]">
            {' '}{name}.
          </span>

          <span className="ml-1">✨</span>

        </p>

        {/* Decorative separator */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#CBA9A7]/50" />
          <span className="text-sm text-[#B58B76]">✦</span>
          <span className="h-px w-12 bg-[#CBA9A7]/50" />
        </div>

      </motion.div>


      {/* Premium personal note card */}
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 40,
          scale: reduceMotion ? 1 : 0.97,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 1.2,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group relative mx-auto mt-16 max-w-md"
      >

        {/* Outer golden glow */}
        <div className="absolute -inset-[1px] rounded-[2.2rem] bg-gradient-to-br from-[#E8C99F]/70 via-white/70 to-[#C995A8]/50 opacity-80 blur-[1px]" />

        {/* Card */}
        <div className="glass relative overflow-hidden rounded-[2.15rem] border border-white/80 bg-gradient-to-b from-[#FFFCF9]/95 to-[#FFF4F1]/95 px-7 py-14 shadow-[0_30px_90px_-35px_rgba(115,68,82,0.25)] sm:px-12 sm:py-16">

          {/* Inner border */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-3 rounded-[1.65rem] border border-[#C8A47D]/20"
          />

          {/* Soft card glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#EBCAD0]/25 blur-[70px]" />

          <div className="relative z-10">

            {/* Top accent */}
            <div className="mx-auto mb-9 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B98A79]" />
              <span className="text-sm text-[#B98A79]">✦</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B98A79]" />
            </div>

            {/* Personal note */}
            <p className="font-serif text-[1.65rem] leading-relaxed text-[#493740] sm:text-3xl">

              Just a little something for you.

              <br />

              <br />

              <span className="italic text-[#A65E79]">
                So no overthinking,
                <br />
                just smile.
              </span>

              <span className="ml-1 not-italic">🙂</span>

            </p>

            {/* Divider */}
            <div className="mx-auto my-9 h-px w-16 bg-gradient-to-r from-transparent via-[#C8A47D]/60 to-transparent" />

            {/* Signature label */}
            <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-[#A58B96]">
              With warm wishes
            </p>

            {/* Name */}
            <p className="mt-4 font-serif text-2xl italic text-[#A65E79]">
              Shubham Jangid
            </p>

          </div>

        </div>

      </motion.div>


      {/* Decorative bloom */}
      <motion.div
        initial={{
          opacity: 0,
          scale: reduceMotion ? 1 : 0.75,
          y: reduceMotion ? 0 : 15,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.4,
          delay: 0.35,
          ease: 'easeOut',
        }}
        className="relative mt-16 flex justify-center"
      >
        <Bloom size={150} />
      </motion.div>


      {/* Bottom signature */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="mt-12"
      >

        <div className="mx-auto mb-5 h-px w-16 bg-gradient-to-r from-transparent via-[#C7A18B]/60 to-transparent" />

        <p className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#B39CA5] sm:text-[10px]">
          Made with a little thought & lots of warmth
        </p>

        <p className="mt-5 font-serif text-xs italic tracking-wide text-[#B99BA3]">
          ✧ A little memory to keep ✧
        </p>

      </motion.div>

    </footer>
  )
}
