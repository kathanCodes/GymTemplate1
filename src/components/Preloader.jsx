import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRELOADER_TAPES } from '../content'

const EASE = [0.76, 0, 0.24, 1]

/** Criss-crossing "caution tape" intro that tears apart as soon as the page has rendered. */
export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => setVisible(false))
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = overflow
    }
  }, [])

  const finish = () => {
    document.body.style.overflow = ''
    onDone()
  }

  return (
    <AnimatePresence onExitComplete={finish}>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut', delay: 1.1 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#050505]"
        >
          <div className="relative flex h-full w-[200vw] scale-110 items-center justify-center">
            {PRELOADER_TAPES.map((tape) => (
              <div
                key={tape.left}
                className={`absolute flex h-0 w-full items-center justify-center ${tape.rotate} ${tape.offsetY}`}
              >
                <motion.div
                  exit={{ x: '-100vw' }}
                  transition={{ duration: tape.duration, ease: EASE, delay: tape.delay }}
                  className="tape tape-left absolute right-1/2 z-20 h-12 w-[100vw] md:h-20"
                >
                  <div className="absolute inset-0 flex items-center justify-end pr-8 md:pr-16">
                    <span className="border-2 border-[#DFFF00] bg-black px-4 py-1 text-xl font-black tracking-[0.15em] whitespace-nowrap text-[#DFFF00] italic md:text-3xl">
                      {tape.left}
                    </span>
                  </div>
                </motion.div>
                <motion.div
                  exit={{ x: '100vw' }}
                  transition={{ duration: tape.duration, ease: EASE, delay: tape.delay }}
                  className="tape tape-right absolute left-1/2 z-20 h-12 w-[100vw] md:h-20"
                >
                  <div className="absolute inset-0 flex items-center justify-start pl-8 md:pl-16">
                    <span className="border-2 border-black bg-[#DFFF00] px-4 py-1 text-xl font-black tracking-[0.15em] whitespace-nowrap text-black italic md:text-3xl">
                      {tape.right}
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
