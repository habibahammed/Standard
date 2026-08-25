import { Clock, MapPin, Phone, Navigation } from 'lucide-react'

const ADDRESS = '123 Market Street'
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`

export default function Contact() {
  return (
    <section id="contact" className="bg-espresso py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-ember">
              Come Say Hello
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-cream sm:text-5xl">
              Find us on Market Street.
            </h2>
            <p className="mt-5 max-w-md font-body text-cream/60 leading-relaxed">
              Drop in for a slow morning or a quick one on the way to work —
              there's always a seat and a fresh pot on.
            </p>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-cream transition-transform hover:-translate-y-0.5 hover:bg-ember-light focus-ring"
            >
              <Navigation size={16} />
              Get Directions
            </a>
          </div>

          <div className="grid gap-5">
            <div className="flex items-start gap-4 rounded-2xl border border-cream/10 bg-espresso-light p-6">
              <Clock size={20} className="mt-0.5 shrink-0 text-ember-light" />
              <div>
                <p className="font-display text-cream">Opening Hours</p>
                <p className="mt-1 font-body text-sm text-cream/60">
                  Monday – Sunday
                  <br />
                  8:00 AM – 9:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-cream/10 bg-espresso-light p-6">
              <MapPin size={20} className="mt-0.5 shrink-0 text-ember-light" />
              <div>
                <p className="font-display text-cream">Location</p>
                <p className="mt-1 font-body text-sm text-cream/60">{ADDRESS}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-cream/10 bg-espresso-light p-6">
              <Phone size={20} className="mt-0.5 shrink-0 text-ember-light" />
              <div>
                <p className="font-display text-cream">Phone</p>
                <a
                  href="tel:+10000000000"
                  className="mt-1 inline-block font-body text-sm text-cream/60 hover:text-cream focus-ring"
                >
                  +1 000 000 0000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
