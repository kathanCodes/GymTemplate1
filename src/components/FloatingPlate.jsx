import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CLUB } from '../content'
import useReducedMotion from '../hooks/useReducedMotion'

/**
 * A weight plate that rolls across the opening sections as the page scrolls,
 * fading out before the Ethos section so it never covers text. Large screens only.
 */
export default function FloatingPlate() {
  const reducedMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const [fadeEnd, setFadeEnd] = useState(Infinity)

  useEffect(() => {
    const measure = () => {
      const ethos = document.getElementById('ethos')
      if (ethos) setFadeEnd(ethos.offsetTop - window.innerHeight * 0.6)
    }
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
    }
  }, [])

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1080])
  const x = useTransform(scrollYProgress, [0, 1], ['-10vw', '70vw'])
  const y = useTransform(scrollYProgress, [0, 1], ['70vh', '-30vh'])
  const fadeStart = fadeEnd - 500
  const opacity = useTransform(scrollY, [fadeStart, fadeEnd], [1, 0], { clamp: true })
  const scale = useTransform(scrollY, [fadeStart, fadeEnd], [1, 0.7], { clamp: true })
  const visibility = useTransform(opacity, (o) => (o <= 0.01 ? 'hidden' : 'visible'))

  if (reducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ rotate, x, y, opacity, scale, visibility }}
      className="pointer-events-none fixed top-1/4 left-10 z-[15] hidden h-64 w-64 items-center justify-center rounded-full border-[12px] border-[#0a0a0a] bg-[#111] shadow-[0_20px_60px_rgba(0,0,0,0.8)] lg:flex"
    >
      <div className="absolute inset-1 rounded-full border border-white/10" />
      <div className="absolute inset-6 rounded-full border-2 border-dashed border-[#DFFF00]/20" />
      <svg className="absolute inset-0 h-full w-full p-2" viewBox="0 0 100 100">
        <path id="plate-text-path" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="transparent" />
        <text className="fill-[#DFFF00] text-[10px] font-black tracking-[0.2em] uppercase">
          <textPath href="#plate-text-path">{`${CLUB.name} • TRAIN HARD • `}</textPath>
        </text>
      </svg>
      <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-[8px] border-[#0a0a0a] bg-[#1a1a1a] shadow-inner">
        <span className="text-2xl leading-none font-black text-white">20</span>
        <span className="mt-0.5 text-[8px] font-bold tracking-widest text-white/40 uppercase">KG</span>
      </div>
    </motion.div>
  )
}
