import { useEffect, useState } from 'react'
import useReducedMotion from '../hooks/useReducedMotion'

const GHOSTS = [
  { color: '#00ffff', clipPath: 'inset(28% 0 42% 0)', transform: 'translateX(-5px)' },
  { color: '#ff00ff', clipPath: 'inset(60% 0 4% 0)', transform: 'translateX(5px)' },
  { color: '#dfff00', clipPath: 'inset(5% 0 80% 0)', transform: 'translate(3px, -2px)', opacity: 0.7 },
]

/**
 * Text that fires a short RGB-split "glitch" every few seconds.
 * The ghost copies are hidden from assistive technology; reduced motion turns the effect off.
 *
 * interval – base ms between pulses · jitter – random extra ms · duration – pulse length in ms
 */
export default function GlitchText({ text, className = '', interval = 3000, jitter = 2000, duration = 160 }) {
  const reducedMotion = useReducedMotion()
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    if (reducedMotion) return undefined
    let on = false
    let timer
    const tick = () => {
      on = !on
      setGlitch(on)
      timer = setTimeout(tick, on ? duration : interval + Math.random() * jitter)
    }
    timer = setTimeout(tick, interval + Math.random() * jitter)
    return () => clearTimeout(timer)
  }, [reducedMotion, interval, jitter, duration])

  return (
    <span className={`relative inline-block ${className}`}>
      <span>{text}</span>
      {glitch &&
        !reducedMotion &&
        GHOSTS.map((ghost) => (
          <span
            key={ghost.color}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={ghost}
          >
            {text}
          </span>
        ))}
    </span>
  )
}
