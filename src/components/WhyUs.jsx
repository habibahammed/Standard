import { Sprout, Users, HeartHandshake } from 'lucide-react'

const REASONS = [
  {
    icon: Sprout,
    title: 'Quality Ingredients',
    text: 'Single-origin beans and real, simple ingredients — nothing artificial ever makes it into the cup.',
  },
  {
    icon: Users,
    title: 'Friendly Atmosphere',
    text: 'A calm, welcoming room where regulars and first-timers are treated exactly the same.',
  },
  {
    icon: HeartHandshake,
    title: 'Made With Care',
    text: 'Every drink and pastry is made to order by hand, never rushed and never phoned in.',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-ember-dark">
            Why Ember &amp; Bean
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">
            What keeps people coming back.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl bg-white/60 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-ember-light">
                <Icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 font-display text-xl text-espresso">{title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-espresso/65">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
