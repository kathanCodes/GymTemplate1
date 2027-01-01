import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CLASSES } from '../content'
import GlitchText from './GlitchText'

/** A native, swipeable, keyboard-scrollable carousel with previous/next buttons. */
export default function Classes() {
  const scrollerRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return undefined
    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateEdges])

  const scrollByCard = (direction) => {
    const el = scrollerRef.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <section
      id="classes"
      aria-labelledby="classes-title"
      className="relative flex min-h-[80vh] flex-col justify-center overflow-hidden bg-[#0a0a0a] py-20 sm:py-32 md:min-h-screen md:py-48"
    >
      <div className="relative z-10 mb-10 flex flex-wrap items-end justify-between gap-6 px-4 sm:mb-16 sm:px-6 md:px-12 lg:px-24">
        <div>
          <h2
            id="classes-title"
            className="mb-4 text-4xl leading-none font-black tracking-tighter text-white uppercase sm:mb-6 sm:text-5xl md:text-7xl"
          >
            <GlitchText text="The Regimens" interval={3500} jitter={2500} />
          </h2>
          <p className="max-w-2xl text-lg font-medium text-gray-300 sm:text-xl md:text-2xl">
            Disciplines designed to break plateaus and rebuild your limits.
          </p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="icon-button" onClick={() => scrollByCard(-1)} disabled={edges.start}>
            <ArrowLeft aria-hidden="true" size={20} />
            <span className="sr-only">Previous classes</span>
          </button>
          <button type="button" className="icon-button" onClick={() => scrollByCard(1)} disabled={edges.end}>
            <ArrowRight aria-hidden="true" size={20} />
            <span className="sr-only">Next classes</span>
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateEdges}
        role="region"
        aria-label="Class list, scrolls sideways"
        tabIndex={0}
        className="class-scroller w-full snap-x snap-mandatory overflow-x-auto scroll-px-4 px-4 pb-8 outline-none sm:scroll-px-6 sm:px-6 sm:pb-12 md:scroll-px-12 md:px-12 lg:scroll-px-24 lg:px-24"
      >
        <ul className="flex w-max gap-4 sm:gap-6">
          {CLASSES.map((cls, i) => (
            <motion.li
              key={cls.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex h-[400px] w-[280px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl shadow-2xl sm:h-[500px] sm:w-[320px] lg:h-[650px] lg:w-[420px]"
            >
              <img
                src={cls.image}
                alt=""
                loading="lazy"
                decoding="async"
                width="840"
                height="840"
                className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent opacity-90" />
              <div className={`absolute top-0 left-0 z-20 h-1.5 w-full ${cls.accent} opacity-80`} />
              <div className="relative z-10 p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-4 text-[6rem] leading-none font-black tracking-tighter text-white/10 select-none sm:-top-32 sm:text-[8rem]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-4 text-3xl leading-[0.9] font-black tracking-tighter text-white uppercase drop-shadow-lg sm:mb-6 sm:text-4xl lg:text-5xl">
                  {cls.name}
                </h3>
                <p className="flex flex-wrap gap-2 sm:gap-3">
                  <span className="pill">
                    <span className="sr-only">Intensity: </span>
                    {cls.intensity}
                  </span>
                  <span className="pill">
                    <span className="sr-only">Duration: </span>
                    {cls.duration}
                  </span>
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
