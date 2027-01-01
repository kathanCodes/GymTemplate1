import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CLUBS } from '../content'
import GlitchText from './GlitchText'

export default function Clubs() {
  const [active, setActive] = useState(0)
  const club = CLUBS[active]

  return (
    <section
      id="clubs"
      aria-labelledby="clubs-title"
      className="flex min-h-screen items-center bg-black px-6 py-24 md:px-12 md:py-40 lg:px-24"
    >
      <div className="grid w-full items-center gap-16 md:gap-24 lg:grid-cols-2">
        <div className="flex flex-col gap-16">
          <div>
            <h2
              id="clubs-title"
              className="text-5xl leading-none font-black tracking-tighter text-white uppercase md:text-7xl"
            >
              <GlitchText text="The Sanctuaries" interval={4000} jitter={3000} />
            </h2>
            <p className="mt-6 max-w-md text-xl font-medium text-gray-300">
              Architectural brutalism meets high-performance engineering. Select a location.
            </p>
          </div>

          <ul className="flex flex-col gap-8" aria-label="Club locations">
            {CLUBS.map((item, i) => {
              const isActive = i === active
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="club-photo"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="group flex w-full items-center gap-6 text-left"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ height: isActive ? 40 : 0, opacity: isActive ? 1 : 0 }}
                      className="w-1.5 shrink-0 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]"
                    />
                    <motion.span
                      animate={{ x: isActive ? 10 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      className="block"
                    >
                      <span
                        className={`block text-4xl font-black tracking-tighter uppercase transition-colors duration-500 md:text-6xl ${
                          isActive ? 'text-white' : 'text-white/45 group-hover:text-white/70'
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`mt-2 block text-sm font-bold tracking-widest text-gray-300 uppercase ${isActive ? '' : 'sr-only'}`}
                      >
                        {item.location}
                      </span>
                    </motion.span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <figure
          id="club-photo"
          className="relative h-[420px] w-full overflow-hidden rounded-sm bg-[#050505] sm:h-[600px] md:h-[800px]"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={club.id}
              src={club.image}
              alt={club.alt}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0, scale: 1.05, filter: 'blur(15px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(15px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover brightness-75 grayscale"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black opacity-80 lg:opacity-50" />
          <figcaption className="absolute bottom-4 left-4 text-sm font-bold tracking-widest text-white uppercase">
            {club.name} · {club.location}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
