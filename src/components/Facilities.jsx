import { motion } from 'framer-motion'
import { FACILITIES } from '../content'
import GlitchText from './GlitchText'

export default function Facilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="bg-black px-6 py-24 md:px-12 md:py-32 lg:px-24"
    >
      <div className="mb-16">
        <h2
          id="facilities-title"
          className="text-5xl leading-none font-black tracking-tighter text-white uppercase md:text-7xl"
        >
          <GlitchText text="The Arsenal" interval={2800} jitter={2000} />
        </h2>
        <p className="mt-6 max-w-2xl text-xl font-medium text-gray-300 md:text-2xl">
          Zones engineered for maximum output and fast recovery.
        </p>
      </div>

      <ul className="grid h-auto grid-cols-1 gap-4 md:h-[90vh] md:grid-cols-4 md:grid-rows-2">
        {FACILITIES.map((facility, i) => (
          <motion.li
            key={facility.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative min-h-[300px] overflow-hidden rounded-sm bg-[#0a0a0a] ${facility.size}`}
          >
            <img
              src={facility.image}
              alt={facility.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover brightness-50 grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-90 group-hover:grayscale-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 md:p-8">
              <h3 className="text-3xl leading-none font-bold tracking-tight text-white uppercase md:text-4xl">
                {facility.name}
              </h3>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
