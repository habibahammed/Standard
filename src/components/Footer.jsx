import { Coffee } from 'lucide-react'

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Menu', id: 'menu' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  const goTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="border-t border-cream/10 bg-espresso py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:px-8 md:flex-row md:justify-between">
        <button
          onClick={() => goTo('home')}
          className="flex items-center gap-2 font-display text-lg text-cream focus-ring"
        >
          <Coffee size={18} className="text-ember" strokeWidth={1.75} />
          Ember &amp; Bean
        </button>

        <ul className="flex flex-wrap justify-center gap-6 font-body text-sm text-cream/55">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button onClick={() => goTo(l.id)} className="hover:text-cream focus-ring">
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <p className="font-body text-xs text-cream/40">
          © {new Date().getFullYear()} Ember &amp; Bean. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
