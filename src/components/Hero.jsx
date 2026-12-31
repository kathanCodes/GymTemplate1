import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { CLUB, HERO_SCENES, SCENE_MS } from '../content'
import useInView from '../hooks/useInView'
import useReducedMotion from '../hooks/useReducedMotion'

const EASE = [0.16, 1, 0.3, 1]

function Tape({ scene, position, playing }) {
  const text = Array(12).fill(scene.tapeText).join('')
  const textClass = scene.outline
    ? 'font-serif italic font-black uppercase tracking-wider text-transparent tape-outline'
    : 'font-black uppercase tracking-tighter text-black'
  const from = position === 'top' ? 0 : '-50%'
  const to = position === 'top' ? '-50%' : 0
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${position}-${scene.id}`}
        aria-hidden="true"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`relative z-20 flex w-full shrink-0 items-center overflow-hidden border-black ${
          position === 'top' ? 'border-b-[6px]' : 'border-t-[6px]'
        }`}
        style={{ backgroundColor: scene.tapeColor }}
      >
        <motion.div
          animate={playing ? { x: [from, to] } : { x: from }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 40 }}
          className={`flex whitespace-nowrap ${position === 'top' ? 'pt-2 pb-4' : 'pt-4 pb-2'}`}
        >
          <span className={`pr-4 text-[12vw] leading-[0.85] ${textClass}`}>{text}</span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const inView = useInView(sectionRef, '0px')
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState({})

  const playing = !reducedMotion && !paused && inView
  const scene = HERO_SCENES[index]

  useEffect(() => {
    if (!playing) return undefined
    const timer = setInterval(() => setIndex((i) => (i + 1) % HERO_SCENES.length), SCENE_MS)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (playing) video.play().catch(() => {})
    else video.pause()
  }, [playing, index])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[560px] w-full flex-col overflow-hidden bg-black pt-14"
    >
      <Tape scene={scene} position="top" playing={playing} />

      <div className="relative z-10 flex w-full flex-1 items-center justify-center overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 bg-zinc-900"
          >
            {failed[scene.id] ? (
              <img src={scene.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover mix-blend-screen"
                src={scene.video}
                poster={scene.poster}
                muted
                loop
                playsInline
                preload={reducedMotion ? 'none' : 'auto'}
                aria-hidden="true"
                tabIndex={-1}
                onError={() => setFailed((f) => ({ ...f, [scene.id]: true }))}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 z-[5] bg-black/45" />

        <div className="relative z-[40] flex w-full max-w-5xl flex-col items-center px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 text-sm font-black tracking-[0.6em] text-[#DFFF00] uppercase drop-shadow-md md:text-base"
          >
            {CLUB.name}
          </motion.h1>
          <motion.a
            href="#ethos"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="hero-cta text-7xl leading-[0.85] font-black tracking-tighter text-white uppercase md:text-8xl lg:text-[11rem]"
          >
            Find out
            <br />
            more
          </motion.a>
        </div>

        {!reducedMotion && (
          <button
            type="button"
            className="icon-button absolute right-4 bottom-4 z-[45] bg-black/60"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
            <span className="sr-only">Pause background video and animation</span>
          </button>
        )}
      </div>

      <Tape scene={scene} position="bottom" playing={playing} />
    </section>
  )
}
