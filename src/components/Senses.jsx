import { motion } from 'framer-motion'

export default function Senses() {
  return (
    <section aria-labelledby="senses-title" className="relative z-20 overflow-hidden bg-black py-12 md:py-24">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex min-h-[80vh] w-full flex-col items-center justify-center border-y-[12px] border-[#0a0a0a] bg-[#DFFF00] px-4 py-24 shadow-[0_0_150px_rgba(223,255,0,0.15)] md:px-12"
      >
        <motion.h2
          id="senses-title"
          initial={{ y: 150, opacity: 0, scale: 0.9 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.2 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <span className="mb-2 text-[16vw] leading-[0.8] font-black tracking-tighter text-black uppercase md:mb-0 md:text-[11vw]">
            Activate
          </span>
          <span className="mb-4 text-[16vw] leading-[0.8] font-black tracking-tighter text-black uppercase md:mb-0 md:text-[11vw]">
            your senses
          </span>
          <span className="senses-outline mt-2 text-[14vw] leading-[0.8] font-black tracking-tighter text-transparent uppercase md:mt-4 md:text-[10vw]">
            Push your limits
          </span>
        </motion.h2>
      </motion.div>
    </section>
  )
}
