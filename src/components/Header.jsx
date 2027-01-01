import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CLUB, NAV } from '../content'
import useDialog from '../hooks/useDialog'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const menuRef = useDialog(open, close)

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="text-lg font-black tracking-tighter text-white uppercase">
          {CLUB.short}
          <span className="sr-only"> Athletic Club — back to top</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#join" className="btn-accent hidden sm:inline-flex">
            Free trial
          </a>
          <button
            type="button"
            className="icon-button md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" size={22} />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      <div
        id="site-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="site-menu fixed inset-0 z-[60] flex-col bg-black px-6 py-4 md:hidden"
      >
        <div className="flex h-10 items-center justify-between">
          <span className="text-lg font-black tracking-tighter text-white uppercase">{CLUB.short}</span>
          <button type="button" className="icon-button" onClick={close} data-autofocus>
            <X aria-hidden="true" size={22} />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-10">
          <ul className="flex flex-col gap-6">
            {[...NAV, { href: '#join', label: 'Free trial' }].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="text-4xl font-black tracking-tighter text-white uppercase hover:text-[#DFFF00]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
