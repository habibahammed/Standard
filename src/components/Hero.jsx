import { ArrowDown } from 'lucide-react'

export default function Hero() {
  const goTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-espresso pt-16"
    >
      {/* Background texture: faint coffee rings */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="coffee-ring absolute -left-16 top-24 h-72 w-72 text-cream" />
        <div className="coffee-ring absolute right-0 top-1/3 h-96 w-96 text-cream" />
        <div className="coffee-ring absolute left-1/3 bottom-0 h-56 w-56 text-cream" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:px-8 py-20 md:grid-cols-2">
        {/* Copy */}
        <div className="order-2 md:order-1">
          <p className="animate-fadeUp font-body text-xs md:text-sm uppercase tracking-[0.3em] text-ember">
            Ember &amp; Bean — Est. Local Roastery
          </p>
          <h1 className="mt-5 animate-fadeUp font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl [animation-delay:100ms]">
            Good Coffee.
            <br />
            <span className="italic text-ember-light">Good Moments.</span>
          </h1>
          <p className="mt-6 max-w-md animate-fadeUp font-body text-base leading-relaxed text-cream/70 [animation-delay:200ms]">
            Craft coffee, fresh pastries and a welcoming space made for slow
            mornings and great conversations.
          </p>

          <div className="mt-9 flex animate-fadeUp flex-wrap gap-4 [animation-delay:300ms]">
            <button
              onClick={() => goTo('menu')}
              className="rounded-full bg-ember px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-cream transition-transform hover:-translate-y-0.5 hover:bg-ember-light focus-ring"
            >
              Explore Menu
            </button>
            <button
              onClick={() => goTo('contact')}
              className="rounded-full border border-cream/25 px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-cream/10 focus-ring"
            >
              Visit Us
            </button>
          </div>
        </div>

        {/* Signature visual: illustrated cup with rising steam */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative h-72 w-72 sm:h-80 sm:w-80">
            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-ember/20 blur-3xl animate-ringPulse" />

            {/* steam */}
            <div className="absolute left-1/2 top-6 -translate-x-1/2 flex gap-3">
              <span className="block h-16 w-2.5 rounded-full bg-cream/50 animate-steam1" />
              <span className="block h-20 w-2.5 rounded-full bg-cream/50 animate-steam2" />
              <span className="block h-16 w-2.5 rounded-full bg-cream/50 animate-steam3" />
            </div>

            {/* cup */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
              <div className="relative h-36 w-44 rounded-b-[2.5rem] rounded-t-lg bg-gradient-to-b from-ember to-ember-dark shadow-2xl shadow-black/40">
                <div className="absolute inset-x-3 top-3 h-6 rounded-full bg-espresso/70" />
                <div className="absolute -right-8 top-6 h-14 w-12 rounded-full border-[6px] border-ember" />
              </div>
              <div className="mx-auto mt-2 h-3 w-52 rounded-full bg-black/30 blur-sm" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => goTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/50 transition-colors hover:text-cream focus-ring"
      >
        <ArrowDown size={22} className="animate-bounce" />
      </button>
    </section>
  )
}
