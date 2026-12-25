import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Welcome from './components/Welcome'
import Hero from './components/Hero'
import Message from './components/Message'
import Memories from './components/Memories'
import Surprise from './components/Surprise'
import Cake from './components/Cake'
import Extras from './components/Extras'
import Finale from './components/Finale'
export default function App() {
  const [open, setOpen] = useState(false)
  useEffect(() => { document.body.style.overflow = open ? '' : 'hidden' }, [open])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!open && <Welcome onOpen={() => setOpen(true)} />}</AnimatePresence>
      {open && <main><Hero /><Message /><Cake /><Memories /><Surprise /><Finale /><Extras /></main>}
    </MotionConfig>
  )
}
