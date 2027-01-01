import { motion } from 'framer-motion'
import { CLUB, COLLAGE } from '../content'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export default function ClubCollage() {
  return (
    <section
      aria-labelledby="collage-title"
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden bg-black py-32 md:py-48"
    >
      <h2 id="collage-title" className="sr-only">
        Inside {CLUB.name}
      </h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-90 mix-blend-difference"
      >
        <span className="-rotate-[8deg] text-[25vw] leading-none font-black tracking-tighter whitespace-nowrap text-[#DFFF00] uppercase drop-shadow-[0_0_50px_rgba(223,255,0,0.2)] md:text-[22vw]">
          {CLUB.short}
        </span>
      </div>

      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.2, once: true }}
        className="relative h-screen w-full max-w-[1400px]"
      >
        {COLLAGE.map((photo) => (
          <motion.li
            key={photo.src}
            variants={item}
            className="absolute z-10 overflow-hidden rounded-md border-4 border-[#0a0a0a] shadow-[0_20px_60px_rgba(0,0,0,0.9)] grayscale transition-[filter,transform] duration-300 hover:z-30 hover:scale-110 hover:grayscale-0"
            style={photo.style}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              width="640"
              height="480"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
