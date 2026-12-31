import { CLUB, CLUBS, FLAGSHIP, NAV } from '../content'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black px-6 pt-24 pb-8 md:px-12 lg:px-24">
      <div className="z-10 mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
        <div className="lg:col-span-2">
          <p className="text-4xl leading-none font-black tracking-tighter text-white uppercase md:text-5xl">
            {CLUB.name}
          </p>
          <p className="mt-6 max-w-md text-lg font-medium text-gray-300">{CLUB.tagline}</p>
          <a href="#join" className="btn-accent mt-8 inline-flex">
            Book a free trial
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-6 text-sm font-black tracking-widest text-white/70 uppercase">Explore</h2>
          <ul className="flex flex-col gap-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="footer-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-6 text-sm font-black tracking-widest text-white/70 uppercase">Clubs &amp; contact</h2>
          <ul className="flex flex-col gap-4 text-sm font-bold tracking-widest text-gray-300 uppercase">
            {CLUBS.map((club) => (
              <li key={club.id}>{club.name}</li>
            ))}
            <li className="text-gray-400">{FLAGSHIP}</li>
          </ul>
          <address className="mt-6 flex flex-col gap-2 text-sm text-gray-300 not-italic">
            <a href={`mailto:${CLUB.email}`} className="footer-link normal-case">
              {CLUB.email}
            </a>
            <span>{CLUB.address}</span>
          </address>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-16 flex h-[22vw] items-end justify-center overflow-hidden select-none"
      >
        <span className="footer-wordmark absolute -bottom-[3vw] text-[25vw] leading-[0.75] font-black tracking-tighter text-transparent uppercase md:text-[20vw]">
          {CLUB.short}
        </span>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-8 text-xs font-bold tracking-widest text-white/60 uppercase md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {CLUB.name} — a fictional club for a website template.
        </p>
        <p>
          Template by{' '}
          <a href="https://github.com/kathanCodes" className="footer-link">
            Kathan Zula
          </a>
        </p>
      </div>
    </footer>
  )
}
