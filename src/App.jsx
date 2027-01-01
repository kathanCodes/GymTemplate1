import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Preloader from './components/Preloader'
import FloatingPlate from './components/FloatingPlate'
import Hero from './components/Hero'
import Senses from './components/Senses'
import ClubCollage from './components/ClubCollage'
import Ethos from './components/Ethos'
import Facilities from './components/Facilities'
import Classes from './components/Classes'
import Memberships from './components/Memberships'
import Clubs from './components/Clubs'
import Join from './components/Join'
import Footer from './components/Footer'
import useHashScroll from './hooks/useHashScroll'

const INTRO_KEY = 'forge-intro-seen'

/** The tape intro plays once per browser session, and never for reduced motion or automated browsers. */
function shouldPlayIntro() {
  try {
    if (navigator.webdriver) return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(INTRO_KEY) !== '1'
  } catch {
    return false
  }
}

export default function App() {
  const [intro, setIntro] = useState(shouldPlayIntro)
  const [plan, setPlan] = useState('')
  useHashScroll()

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage can be unavailable (private mode); the intro simply plays again.
    }
    setIntro(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {intro && <Preloader onDone={finishIntro} />}
      <Header />
      <FloatingPlate />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Senses />
        <ClubCollage />
        <Ethos />
        <Facilities />
        <Classes />
        <Memberships onChoose={setPlan} />
        <Clubs />
        <Join plan={plan} onPlanChange={setPlan} />
      </main>
      <Footer />
    </MotionConfig>
  )
}
