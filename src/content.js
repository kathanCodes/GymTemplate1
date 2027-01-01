/**
 * All copy and media for the site in one place, so the template can be re-branded
 * by editing this file only.
 *
 * FORGE Athletic Club is a fictional business. Names, locations, prices, statistics
 * and contact details below are placeholders, not claims about a real gym.
 */

export const CLUB = {
  name: 'FORGE Athletic Club',
  short: 'FORGE',
  tagline: 'Strength, conditioning and recovery under one roof.',
  email: 'hello@example.com',
  phone: '+00 000 000 000',
  address: '1 Example Street, Example City',
  notice:
    'FORGE Athletic Club is a fictional gym used to demonstrate this website template. Names, locations, prices and figures are placeholders.',
}

export const NAV = [
  { href: '#ethos', label: 'Ethos' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#classes', label: 'Classes' },
  { href: '#memberships', label: 'Memberships' },
  { href: '#clubs', label: 'Clubs' },
]

/** Hero scenes: each shows one short looping clip between two coloured tapes. */
export const HERO_SCENES = [
  {
    id: 'forge',
    tapeColor: '#DFFF00',
    tapeText: 'FORGE CLUB — ',
    outline: false,
    video: '/media/scene-1.mp4',
    poster: '/media/scene-1.webp',
  },
  {
    id: 'limits',
    tapeColor: '#B026FF',
    tapeText: 'NEW LIMITS — ',
    outline: true,
    video: '/media/scene-2.mp4',
    poster: '/media/scene-2.webp',
  },
  {
    id: 'inside',
    tapeColor: '#00FFFF',
    tapeText: 'STEP INSIDE — ',
    outline: false,
    video: '/media/scene-3.mp4',
    poster: '/media/scene-3.webp',
  },
  {
    id: 'moving',
    tapeColor: '#FF007F',
    tapeText: 'KEEP MOVING — ',
    outline: true,
    video: '/media/scene-4.mp4',
    poster: '/media/scene-4.webp',
  },
  {
    id: 'hydrated',
    tapeColor: '#FF5E00',
    tapeText: 'STAY HYDRATED — ',
    outline: false,
    video: '/media/scene-5.mp4',
    poster: '/media/scene-5.webp',
  },
]

export const SCENE_MS = 8000

export const PRELOADER_TAPES = [
  {
    left: 'BREAK YOUR LIMITS',
    right: 'NO EXCUSES',
    rotate: '-rotate-6',
    offsetY: '-translate-y-24',
    delay: 0,
    duration: 1.6,
  },
  {
    left: 'REDEFINE YOUR PHYSIOLOGY',
    right: 'ELEVATE YOUR BASELINE',
    rotate: 'rotate-[8deg]',
    offsetY: 'translate-y-4',
    delay: 0.1,
    duration: 1.5,
  },
  {
    left: 'EMBRACE THE GRIND',
    right: 'WE REJECT THE AVERAGE',
    rotate: '-rotate-[12deg]',
    offsetY: 'translate-y-32',
    delay: 0.2,
    duration: 1.8,
  },
  {
    left: 'CONSISTENCY WINS',
    right: 'SHOW UP DAILY',
    rotate: 'rotate-[4deg]',
    offsetY: '-translate-y-48',
    delay: 0.05,
    duration: 1.7,
  },
]

/** Collage photos are decorative; `alt` still describes them for screen readers. */
export const COLLAGE = [
  {
    src: '/media/collage-weights.webp',
    alt: 'Rows of dumbbells on a rack',
    style: { top: '10%', left: '5%', rotate: '-12deg', width: 'clamp(160px, 20vw, 300px)' },
  },
  {
    src: '/media/collage-barbell.webp',
    alt: 'Athlete holding a barbell overhead',
    style: { top: '5%', right: '10%', rotate: '8deg', width: 'clamp(170px, 22vw, 320px)' },
  },
  {
    src: '/media/collage-curl.webp',
    alt: 'Athlete curling an EZ bar',
    style: { top: '40%', left: '-5%', rotate: '-5deg', width: 'clamp(180px, 25vw, 350px)' },
  },
  {
    src: '/media/collage-hiit.webp',
    alt: 'Battle-rope training',
    style: { bottom: '15%', left: '15%', rotate: '15deg', width: 'clamp(150px, 22vw, 280px)' },
  },
  {
    src: '/media/collage-combat.webp',
    alt: 'Martial artist training on a beach at sunset',
    style: { bottom: '5%', right: '5%', rotate: '-10deg', width: 'clamp(170px, 24vw, 320px)' },
  },
  {
    src: '/media/collage-riverside.webp',
    alt: 'Bright gym floor with bikes and racks',
    style: { top: '35%', right: '-5%', rotate: '12deg', width: 'clamp(150px, 20vw, 260px)' },
  },
  {
    src: '/media/collage-cardio.webp',
    alt: 'Treadmills and benches in a dark gym',
    style: { top: '55%', right: '25%', rotate: '-8deg', width: 'clamp(160px, 22vw, 290px)' },
  },
  {
    src: '/media/collage-campus.webp',
    alt: 'Athlete stretching between cable machines',
    style: { bottom: '25%', left: '40%', rotate: '6deg', width: 'clamp(170px, 25vw, 310px)' },
  },
]

/** Placeholder figures; replace with real, verifiable numbers before launch. */
export const STATS = [
  { value: '12K+', label: 'Members' },
  { value: '98%', label: 'Retention' },
  { value: '24/7', label: 'Access' },
]

export const FACILITIES = [
  {
    name: 'Free Weights',
    size: 'md:col-span-2 md:row-span-2',
    image: '/media/free-weights.webp',
    alt: 'Long rack of dumbbells beside a training floor',
  },
  {
    name: 'Cardio Studio',
    size: 'md:col-span-1 md:row-span-1',
    image: '/media/cardio.webp',
    alt: 'Treadmills and benches facing floor-to-ceiling windows',
  },
  {
    name: 'Recovery & Spa',
    size: 'md:col-span-1 md:row-span-2',
    image: '/media/recovery.webp',
    alt: 'Rolled towel, candle and lotion in a spa',
  },
  {
    name: 'Combat Arena',
    size: 'md:col-span-1 md:row-span-1',
    image: '/media/combat.webp',
    alt: 'Martial artist holding a stance at sunset',
  },
]

export const CLASSES = [
  {
    name: 'HIIT Execution',
    intensity: 'Extreme',
    duration: '45 min',
    accent: 'bg-red-500',
    image: '/media/class-hiit.webp',
  },
  {
    name: 'Reformer Pilates',
    intensity: 'Medium',
    duration: '60 min',
    accent: 'bg-blue-400',
    image: '/media/class-pilates.webp',
  },
  {
    name: 'Combat & Striking',
    intensity: 'High',
    duration: '60 min',
    accent: 'bg-orange-500',
    image: '/media/class-combat.webp',
  },
  {
    name: 'Hypertrophy Labs',
    intensity: 'High',
    duration: '90 min',
    accent: 'bg-purple-500',
    image: '/media/class-hypertrophy.webp',
  },
  {
    name: 'Active Recovery',
    intensity: 'Low',
    duration: '30 min',
    accent: 'bg-green-400',
    image: '/media/class-recovery.webp',
  },
  {
    name: 'Endurance Ride',
    intensity: 'Extreme',
    duration: '60 min',
    accent: 'bg-yellow-400',
    image: '/media/class-endurance.webp',
  },
]

/** Prices in whole euros. Annual = 10 × monthly (two months free). */
export const PLANS = [
  {
    id: 'standard',
    name: 'The Standard',
    monthly: 89,
    features: ['Full access to one club', 'Standard studio classes', 'Locker room access', 'Member app'],
    featured: false,
  },
  {
    id: 'executive',
    name: 'The Executive',
    monthly: 149,
    features: [
      'Priority class booking',
      'All specialist classes',
      'Spa & recovery zones',
      'Private locker',
      'One PT session a month',
    ],
    featured: true,
  },
  {
    id: 'zenith',
    name: 'The Zenith',
    monthly: 299,
    features: [
      'Access to every club',
      'Unlimited personal training',
      'Private recovery suites',
      'Nutrition plan',
      'Reserved parking',
    ],
    featured: false,
  },
]

export const CLUBS = [
  {
    id: 'riverside',
    name: 'Forge Riverside',
    location: 'Riverside District',
    image: '/media/club-riverside.webp',
    alt: 'Bright training floor with bikes and racks',
  },
  {
    id: 'central',
    name: 'Forge Central',
    location: 'Financial District',
    image: '/media/cardio.webp',
    alt: 'Cardio area with treadmills by tall windows',
  },
  {
    id: 'campus',
    name: 'Forge Campus',
    location: 'University Quarter',
    image: '/media/club-campus.webp',
    alt: 'Athlete between cable machines under spotlights',
  },
]

export const FLAGSHIP = 'Flagship club — opening 2027'
