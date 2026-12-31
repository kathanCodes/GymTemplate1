import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { STATS } from '../content'
import GlitchText from './GlitchText'
import useReducedMotion from '../hooks/useReducedMotion'

const EASE = [0.16, 1, 0.3, 1]

/** Deterministic pseudo-random numbers, so particles look random but render the same every time. */
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const random = seeded(42)
const PARTICLES = Array.from({ length: 8 }, (_, i) => {
  const left = 25 + random() * 50
  return {
    id: i,
    left,
    drift: left + (random() - 0.5) * 15,
    size: random() * 4 + 2,
    duration: 12 + random() * 10,
    delay: random() * 10,
  }
})

/** Word-by-word reveal. Screen readers get the sentence once, not word fragments. */
function RevealWords({ text, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={`${word}-${i}`} className="mr-[0.18em] inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.65, delay: delay + i * 0.08, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  )
}

function StatPill({ value, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="flex flex-col items-start gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm sm:px-5"
    >
      <span className="text-2xl leading-none font-black tracking-tighter text-white sm:text-3xl md:text-4xl">
        {value}
      </span>
      <span className="text-[10px] font-semibold tracking-widest text-gray-300 uppercase sm:text-xs">{label}</span>
    </motion.li>
  )
}

export default function Ethos() {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])
  const stripeLeft = useTransform(scrollYProgress, [0.1, 0.6], ['140%', '0%'])
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="ethos"
      ref={ref}
      aria-labelledby="ethos-title"
      className="relative min-h-screen overflow-hidden bg-[#080808]"
    >
      <motion.div
        aria-hidden="true"
        style={{ left: stripeLeft }}
        className="pointer-events-none absolute inset-y-0 z-0"
      >
        <div className="ethos-stripe h-full w-[2px] opacity-30" />
      </motion.div>
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 z-0 opacity-[0.035]" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 gap-0 py-24 md:py-32 lg:grid-cols-2">
        <div className="relative flex flex-col justify-center px-6 md:px-16 lg:px-24">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 flex items-center gap-3 text-xs font-black tracking-[0.4em] text-[#dfff00] uppercase"
          >
            <span aria-hidden="true" className="h-px w-10 bg-[#dfff00]" />
            Our ethos
          </motion.p>

          <motion.div style={{ y: yText }} className="max-w-xl">
            <h2
              id="ethos-title"
              className="text-[clamp(3.25rem,8vw,7rem)] leading-[0.88] font-black tracking-tighter uppercase"
            >
              <span className="block text-white/40">
                <RevealWords text="Elevate" delay={0.2} />
              </span>
              <span className="block text-white/60">
                <RevealWords text="Your" delay={0.3} />
              </span>
              <span className="block text-white">
                <GlitchText text="Baseline." interval={2500} jitter={1500} />
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-10 max-w-md text-lg leading-relaxed font-medium text-gray-300 md:text-xl"
            >
              We reject the average. A club built for people who want the best in performance, recovery and coaching —
              whatever their starting point.
            </motion.p>
          </motion.div>

          <ul className="mt-12 grid max-w-md grid-cols-3 gap-3" aria-label="Club at a glance">
            {STATS.map((stat, i) => (
              <StatPill key={stat.label} {...stat} delay={0.8 + i * 0.1} />
            ))}
          </ul>

          <div aria-hidden="true" className="mt-14 overflow-hidden border-t border-white/5 pt-6">
            <motion.div
              animate={{ x: [0, '-50%'] }}
              transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
              className="flex whitespace-nowrap"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className="pr-6 text-xs font-black tracking-[0.3em] text-white/15 uppercase">
                  STRENGTH · RECOVERY · PRECISION · ELITE ·
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="relative flex items-center justify-center px-4 pt-16 lg:px-8 lg:pt-0">
          {!reducedMotion && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center mix-blend-screen"
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 0.3, 0], scale: [0.8, 1.5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: i * 1.6 }}
                    className="haze absolute h-[80%] w-[80%] rounded-full blur-[80px]"
                  />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden mix-blend-screen"
              >
                {PARTICLES.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, top: '100%', left: `${p.left}%` }}
                    animate={{
                      opacity: [0, 0.25, 0.25, 0],
                      top: ['100%', '-5%'],
                      left: [`${p.left}%`, `${p.drift}%`],
                      scale: [0, 1, 0.8],
                    }}
                    transition={{ duration: p.duration, repeat: Infinity, ease: 'linear', delay: p.delay }}
                    className="particle absolute rounded-full bg-white/40"
                    style={{ width: p.size, height: p.size }}
                  />
                ))}
              </div>
            </>
          )}

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.4, ease: EASE }}
            className="relative z-10 flex min-h-[360px] w-full items-end justify-center md:min-h-[500px]"
          >
            <img
              src="/media/athlete-curl.webp"
              alt="Athlete curling a dumbbell"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-auto max-h-[700px] w-full object-contain object-bottom drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            />
          </motion.div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}
