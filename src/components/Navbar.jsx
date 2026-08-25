import { useEffect, useState } from 'react'
import { Menu, X, Coffee } from 'lucide-react'

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Menu', id: 'menu' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-espresso/95 backdrop-blur shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-8 flex items-center justify-between h-16 md:h-20">
        <button
          onClick={() => goTo('home')}
          className="flex items-center gap-2 text-cream font-display text-xl tracking-wide focus-ring"
          aria-label="Ember & Bean, go to home"
        >
          <Coffee size={22} className="text-ember" strokeWidth={1.75} />
          <span>Ember &amp; Bean</span>
        </button>

        <ul className="hidden md:flex items-center gap-9 font-body text-sm tracking-wide text-cream/85">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => goTo(l.id)}
                className="relative py-1 transition-colors hover:text-cream focus-ring after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-ember after:transition-all hover:after:w-full"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => goTo('contact')}
          className="hidden md:inline-flex items-center rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-cream tracking-wide transition-colors hover:bg-ember-light focus-ring"
        >
          Visit Us
        </button>

        <button
          className="md:hidden text-cream focus-ring p-1"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-espresso ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-6 pt-2 font-body text-cream/90">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => goTo(l.id)}
                className="w-full text-left py-3 border-b border-cream/10 focus-ring"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => goTo('contact')}
              className="mt-4 w-full rounded-full bg-ember py-3 text-center font-semibold text-cream focus-ring"
            >
              Visit Us
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
