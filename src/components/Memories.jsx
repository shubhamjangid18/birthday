import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Floating } from './Effects'
import { photos } from '../config'

function Polaroid({ photo, tilt, onOpen }) {
  return (
    <motion.button onClick={() => onOpen(photo)} aria-label={`View ${photo.alt}`}
      className="relative block w-full bg-white p-2.5 pb-10 shadow-[0_25px_50px_-20px_rgba(74,44,78,.45)]"
      initial={{ opacity: 0, y: 60, rotate: tilt * 3 }} whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.1 }} transition={{ type: 'spring', stiffness: 70, damping: 14 }}
      whileHover={{ y: -8, rotate: 0 }} whileTap={{ scale: 0.97 }}>
      {/* tape */}
      <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-gold/35 backdrop-blur-sm" />
      {/* h-auto = photo apne asli shape mein, koi crop nahi */}
      <motion.img src={photo.src} alt={photo.alt} className="block h-auto min-h-[8rem] w-full"
        initial={{ filter: 'blur(14px) sepia(.8)' }} whileInView={{ filter: 'blur(0px) sepia(0)' }}
        viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2 }} />
      <span aria-hidden className="absolute bottom-2 right-3 text-gold">✦</span>
    </motion.button>
  )
}

export default function Memories() {
  const [active, setActive] = useState(null)

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-lilac/50 to-cream px-5 py-28">
      <Floating count={10} />

      <div className="relative mx-auto max-w-2xl">
        <h2 className="title mx-auto max-w-xl text-center text-4xl sm:text-5xl">A little collection of happy moments.</h2>

        <div className="mt-14 grid grid-cols-2 items-center gap-x-4 gap-y-8 sm:gap-x-8">
          {photos.map((p, i) => (
            <Polaroid key={p.src} photo={p} tilt={i % 2 ? 3 : -3} onOpen={setActive} />
          ))}
        </div>

        <motion.p className="mx-auto mt-14 max-w-sm text-center font-serif text-2xl italic text-rose"
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          Sorry, I didn’t have any better photos of you 😅
        </motion.p>
      </div>

      {/* full-screen view */}
      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-plum/80 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.img src={active.src} alt={active.alt} className="max-h-[80vh] max-w-full rounded-xl border-8 border-white shadow-2xl"
              initial={{ scale: 0.6, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.7 }} transition={{ type: 'spring', damping: 18 }} />
            <button aria-label="Close photo" className="absolute right-4 top-4 rounded-full bg-white p-2 text-plum"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}